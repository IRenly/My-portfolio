/**
 * Sistema de cache en memoria para APIs
 * Limita las peticiones externas a cada 5 minutos
 */

interface CacheItem<T> {
  data: T;
  timestamp: number;
  ttl: number; // Time to live en milisegundos
}

class MemoryCache {
  private cache = new Map<string, CacheItem<any>>();
  private readonly DEFAULT_TTL = 5 * 60 * 1000; // 5 minutos

  /**
   * Obtiene un elemento del cache si no ha expirado
   */
  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }

    // Verificar si ha expirado
    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return null;
    }

    return item.data as T;
  }

  /**
   * Almacena un elemento en el cache
   */
  set<T>(key: string, data: T, ttl: number = this.DEFAULT_TTL): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    });
  }

  /**
   * Elimina un elemento específico del cache
   */
  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  /**
   * Limpia todo el cache
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Obtiene o ejecuta una función y cachea el resultado
   */
  async getOrSet<T>(
    key: string, 
    fn: () => Promise<T>, 
    ttl?: number
  ): Promise<T> {
    // Intentar obtener del cache primero
    const cached = this.get<T>(key);
    if (cached !== null) {
      console.log(`Cache HIT para ${key}`);
      return cached;
    }

    console.log(`Cache MISS para ${key}, ejecutando función...`);
    
    // Si no está en cache, ejecutar la función
    const result = await fn();
    
    // Guardar en cache
    this.set(key, result, ttl);
    
    return result;
  }

  /**
   * Obtiene estadísticas del cache
   */
  getStats() {
    const now = Date.now();
    let expired = 0;
    let active = 0;

    for (const [key, item] of this.cache.entries()) {
      if (now - item.timestamp > item.ttl) {
        expired++;
      } else {
        active++;
      }
    }

    return {
      total: this.cache.size,
      active,
      expired,
      memoryUsage: JSON.stringify([...this.cache.entries()]).length
    };
  }

  /**
   * Limpia elementos expirados del cache
   */
  cleanup(): number {
    const now = Date.now();
    let cleaned = 0;

    for (const [key, item] of this.cache.entries()) {
      if (now - item.timestamp > item.ttl) {
        this.cache.delete(key);
        cleaned++;
      }
    }

    if (cleaned > 0) {
      console.log(`Cache cleanup: eliminados ${cleaned} elementos expirados`);
    }

    return cleaned;
  }
}

// Instancia global del cache
export const cache = new MemoryCache();

// Limpiar cache cada 10 minutos
setInterval(() => {
  cache.cleanup();
}, 10 * 60 * 1000);

// Log de estadísticas cada 30 minutos (solo en desarrollo)
if (import.meta.env.DEV) {
  setInterval(() => {
    const stats = cache.getStats();
    console.log('Cache Stats:', stats);
  }, 30 * 60 * 1000);
}

/**
 * Wrapper para funciones que necesitan cache
 */
export function withCache<T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  keyGenerator: (...args: T) => string,
  ttl?: number
) {
  return async (...args: T): Promise<R> => {
    const key = keyGenerator(...args);
    return cache.getOrSet(key, () => fn(...args), ttl);
  };
}

/**
 * Claves predefinidas para las APIs
 */
export const CACHE_KEYS = {
  SPOTIFY_NOW_PLAYING: 'spotify:now-playing',
  SPOTIFY_RECENTLY_PLAYED: 'spotify:recently-played',
  SPOTIFY_ACCESS_TOKEN: 'spotify:access-token',
  DISCORD_ACTIVITY: 'discord:activity',
  DISCORD_USER: 'discord:user'
} as const;
