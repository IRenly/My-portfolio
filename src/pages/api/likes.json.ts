import type { APIRoute } from 'astro';
import { cache, CACHE_KEYS } from '../../lib/cache';

// Simulamos un contador en memoria (se resetea en cada deploy)
// En una implementación real, usarías una base de datos
let likesCount = 1; // Valor inicial

// Función para leer likes con cache
async function readLikes(): Promise<number> {
  return cache.getOrSet('likes:count', async () => {
    return likesCount;
  }, 5 * 60 * 1000); // Cache por 5 minutos
}

// Función para escribir likes
async function writeLikes(likes: number): Promise<void> {
  likesCount = likes;
  // Invalidar cache cuando se actualiza
  cache.delete('likes:count');
}

// GET - Obtener el número de likes
export const GET: APIRoute = async () => {
  try {
    const likesData = await likesService.getLikes();
    
    return new Response(JSON.stringify({ 
      likes: likesData.count 
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=120'
      }
    });
  } catch (error) {
    console.error('Error al obtener likes:', error);
    
    return new Response(JSON.stringify({ 
      error: 'Failed to read likes',
      likes: 0
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }
    });
  }
};

// POST - Incrementar likes
export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const action = body.action; // 'increment' o 'decrement'
    
    if (action === 'increment') {
      const likesData = await likesService.incrementLikes();
      
      return new Response(JSON.stringify({ 
        likes: likesData.count 
      }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        }
      });
    } else {
      // Para decrement solo devolvemos el valor actual
      const likesData = await likesService.getLikes();
      
      return new Response(JSON.stringify({ 
        likes: likesData.count 
      }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        }
      });
    }
  } catch (error) {
    console.error('Error al actualizar likes:', error);
    
    return new Response(JSON.stringify({ 
      error: 'Failed to update likes',
      likes: 0
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }
    });
  }
};

export const prerender = false;