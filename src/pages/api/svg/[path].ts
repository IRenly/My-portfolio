import type { APIRoute } from 'astro';
import { readFile } from 'fs/promises';
import { join } from 'path';

export const GET: APIRoute = async ({ params }) => {
  try {
    const { path } = params;
    
    if (!path || path.includes('..') || path.includes('/')) {
      return new Response('Invalid path', { status: 400 });
    }

    // Construir la ruta completa del archivo SVG
    // En Vercel, los assets están en la raíz del proyecto
    const svgPath = join(import.meta.env.DEV ? process.cwd() : '.', 'src', 'assets', `${path}.svg`);
    
    // Leer el archivo SVG
    const svgContent = await readFile(svgPath, 'utf-8');
    
    return new Response(svgContent, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=86400, immutable', // Cache por 24 horas
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('Error serving SVG:', error);
    
    // SVG de fallback
    const fallbackSVG = `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 6v6l4 2"/>
    </svg>`;
    
    return new Response(fallbackSVG, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=3600', // Cache por 1 hora
      },
    });
  }
};
