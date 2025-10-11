import { cache, CACHE_KEYS } from './cache';

const DISCORD_USER_ID = import.meta.env.DISCORD_USER_ID;
const LANYARD_API = `https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`;

export interface DiscordActivity {
  name: string;
  type: number; // 0: Playing, 1: Streaming, 2: Listening, 3: Watching, 4: Custom, 5: Competing
  state?: string;
  details?: string;
  timestamps?: {
    start?: number;
    end?: number;
  };
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  };
  application_id?: string;
  buttons?: string[];
}

export interface DiscordUser {
  username: string;
  discriminator: string;
  avatar: string;
  id: string;
}

export interface DiscordPresence {
  active_on_discord_desktop: boolean;
  active_on_discord_mobile: boolean;
  active_on_discord_web: boolean;
  activities: DiscordActivity[];
  discord_status: 'online' | 'idle' | 'dnd' | 'offline';
  discord_user: DiscordUser;
  listening_to_spotify: boolean;
}

export interface LanyardResponse {
  success: boolean;
  data: DiscordPresence;
}

/**
 * Obtiene la actividad actual de Discord usando Lanyard API
 * Lanyard es un servicio gratuito que rastrea la presencia de Discord
 */
export const getDiscordActivity = async (): Promise<LanyardResponse | null> => {
  if (!DISCORD_USER_ID) {
    console.error('DISCORD_USER_ID no está configurado');
    return null;
  }

  return cache.getOrSet(CACHE_KEYS.DISCORD_ACTIVITY, async () => {
    try {
      const response = await fetch(LANYARD_API);
      
      if (!response.ok) {
        console.error('Error al obtener actividad de Discord:', response.status);
        return null;
      }

      const data: LanyardResponse = await response.json();
      return data;
    } catch (error) {
      console.error('Error al conectar con Lanyard API:', error);
      return null;
    }
  }, 5 * 60 * 1000); // Cache por 5 minutos
};

/**
 * Filtra las actividades para obtener solo la actividad principal (juego, streaming, etc.)
 * Excluye Spotify y actividades personalizadas
 */
export const getPrimaryActivity = (activities: DiscordActivity[]): DiscordActivity | null => {
  if (!activities || activities.length === 0) return null;

  // Filtrar actividades de Spotify (ya lo tenemos integrado)
  const filtered = activities.filter(
    (activity) => activity.name !== 'Spotify' && activity.type !== 2
  );

  // Priorizar actividades de juegos (type 0) o streaming (type 1)
  const gaming = filtered.find((activity) => activity.type === 0 || activity.type === 1);
  return gaming || filtered[0] || null;
};

/**
 * Convierte timestamp a duración legible (ej: "1:30:24")
 */
export const formatDuration = (start?: number): string => {
  if (!start) return '0:00';

  const now = Date.now();
  const elapsed = Math.floor((now - start) / 1000); // segundos
  
  const hours = Math.floor(elapsed / 3600);
  const minutes = Math.floor((elapsed % 3600) / 60);
  const seconds = elapsed % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

/**
 * Obtiene la URL de la imagen del asset de Discord
 */
export const getAssetURL = (applicationId: string, assetId: string): string => {
  if (!assetId) return '';
  
  // Assets externos (media.discordapp)
  if (assetId.startsWith('mp:external/')) {
    const externalId = assetId.replace('mp:external/', '').split('/')[0];
    return `https://media.discordapp.net/external/${externalId}`;
  }
  
  // Assets de aplicaciones (app-assets)
  if (assetId.startsWith('mp:')) {
    const cleanId = assetId.replace('mp:', '');
    return `https://cdn.discordapp.com/app-assets/${applicationId}/${cleanId}.png`;
  }
  
  // Assets normales
  return `https://cdn.discordapp.com/app-assets/${applicationId}/${assetId}.png?size=512`;
};

