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
    const likes = await readLikes();
    return new Response(JSON.stringify({ likes }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=120'
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to read likes' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};

// POST - Incrementar o decrementar likes
export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const action = body.action; // 'increment' o 'decrement'
    
    const currentLikes = await readLikes();
    let newLikes = currentLikes;
    
    if (action === 'increment') {
      newLikes = currentLikes + 1;
    } else if (action === 'decrement' && currentLikes > 0) {
      newLikes = currentLikes - 1;
    }
    
    await writeLikes(newLikes);
    
    return new Response(JSON.stringify({ likes: newLikes }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to update likes' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};

export const prerender = false;

