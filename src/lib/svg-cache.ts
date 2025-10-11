/**
 * Sistema de cache y optimización para SVGs
 * Evita peticiones duplicadas y mejora el rendimiento
 */

interface SVGData {
  content: string;
  lastModified: number;
}

class SVGCache {
  private cache = new Map<string, SVGData>();
  private readonly CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 horas

  /**
   * Obtiene el contenido SVG desde cache o lo carga
   */
  async getSVG(path: string): Promise<string> {
    const cached = this.cache.get(path);
    const now = Date.now();

    // Verificar si está en cache y no ha expirado
    if (cached && (now - cached.lastModified) < this.CACHE_DURATION) {
      return cached.content;
    }

    // Cargar el SVG
    try {
      const response = await fetch(path);
      if (!response.ok) {
        console.error(`Error loading SVG: ${path}`);
        return this.getFallbackSVG();
      }

      const content = await response.text();
      
      // Guardar en cache
      this.cache.set(path, {
        content,
        lastModified: now
      });

      return content;
    } catch (error) {
      console.error(`Error fetching SVG ${path}:`, error);
      return this.getFallbackSVG();
    }
  }

  /**
   * SVG de fallback cuando no se puede cargar el original
   */
  private getFallbackSVG(): string {
    return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 6v6l4 2"/>
    </svg>`;
  }

  /**
   * Preload SVGs críticos
   */
  async preloadSVGs(paths: string[]): Promise<void> {
    const promises = paths.map(path => this.getSVG(path));
    await Promise.all(promises);
  }

  /**
   * Limpiar cache expirado
   */
  cleanup(): void {
    const now = Date.now();
    for (const [path, data] of this.cache.entries()) {
      if ((now - data.lastModified) > this.CACHE_DURATION) {
        this.cache.delete(path);
      }
    }
  }
}

export const svgCache = new SVGCache();

// Limpiar cache cada hora
setInterval(() => {
  svgCache.cleanup();
}, 60 * 60 * 1000);

/**
 * Rutas de SVGs optimizadas - usar endpoint API en lugar de imports estáticos
 */
export const SVG_PATHS = {
  // Tecnologías principales
  REACT: '/api/svg/react',
  TYPESCRIPT: '/api/svg/typescript',
  NODEJS: '/api/svg/nodejs',
  TAILWIND: '/api/svg/tailwind',
  ASTRO: '/api/svg/astro',
  POSTGRESQL: '/api/svg/postgresql',
  PYTHON: '/api/svg/python',
  DOCKER: '/api/svg/docker',
  
  // Tecnologías adicionales
  ANGULAR: '/api/svg/angular',
  JAVASCRIPT: '/api/svg/javascript',
  HTML5: '/api/svg/html5',
  PHP: '/api/svg/php',
  LARAVEL: '/api/svg/laravel',
  GIT: '/api/svg/git',
  FIGMA: '/api/svg/figma',
  POSTMAN: '/api/svg/postman',
} as const;

/**
 * Configuración de tecnologías optimizada
 */
export const TECHNOLOGIES_CONFIG = {
  main: [
    { name: 'TypeScript', path: SVG_PATHS.TYPESCRIPT, color: '#3178C6' },
    { name: 'React', path: SVG_PATHS.REACT, color: '#61DAFB' },
    { name: 'Astro', path: SVG_PATHS.ASTRO, color: '#FF5D01' },
    { name: 'Node.js', path: SVG_PATHS.NODEJS, color: '#339933' },
    { name: 'Tailwind CSS', path: SVG_PATHS.TAILWIND, color: '#38BDF8' },
    { name: 'PostgreSQL', path: SVG_PATHS.POSTGRESQL, color: '#4169E1' },
    { name: 'Python', path: SVG_PATHS.PYTHON, color: '#3776AB' },
    { name: 'Docker', path: SVG_PATHS.DOCKER, color: '#2496ED' },
  ],
  
  all: [
    // Frontend
    { name: "React", path: SVG_PATHS.REACT, color: "#61DAFB", category: "frontend" },
    { name: "Angular", path: SVG_PATHS.ANGULAR, color: "#DD0031", category: "frontend" },
    { name: "Astro", path: SVG_PATHS.ASTRO, color: "#FF5D01", category: "frontend" },
    { name: "TypeScript", path: SVG_PATHS.TYPESCRIPT, color: "#3178C6", category: "frontend" },
    { name: "JavaScript", path: SVG_PATHS.JAVASCRIPT, color: "#F7DF1E", category: "frontend" },
    { name: "Tailwind CSS", path: SVG_PATHS.TAILWIND, color: "#38BDF8", category: "frontend" },
    { name: "HTML5", path: SVG_PATHS.HTML5, color: "#E34F26", category: "frontend" },
    
    // Backend
    { name: "Node.js", path: SVG_PATHS.NODEJS, color: "#339933", category: "backend" },
    { name: "Python", path: SVG_PATHS.PYTHON, color: "#3776AB", category: "backend" },
    { name: "PHP", path: SVG_PATHS.PHP, color: "#777BB4", category: "backend" },
    { name: "PostgreSQL", path: SVG_PATHS.POSTGRESQL, color: "#4169E1", category: "backend" },
    { name: "Laravel", path: SVG_PATHS.LARAVEL, color: "#FF2D20", category: "backend" },

    // Tools
    { name: "Git", path: SVG_PATHS.GIT, color: "#F05032", category: "tools" },
    { name: "Docker", path: SVG_PATHS.DOCKER, color: "#2496ED", category: "tools" },
    { name: "Figma", path: SVG_PATHS.FIGMA, color: "#F24E1E", category: "tools" },
    { name: "Postman", path: SVG_PATHS.POSTMAN, color: "#FF6C37", category: "tools" },
  ]
} as const;
