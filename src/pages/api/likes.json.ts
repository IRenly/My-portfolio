import type { APIRoute } from 'astro';
import fs from 'fs/promises';
import path from 'path';

const LIKES_FILE = path.join(process.cwd(), 'likes.json');

// Función para leer likes
async function readLikes(): Promise<number> {
  try {
    const data = await fs.readFile(LIKES_FILE, 'utf-8');
    const json = JSON.parse(data);
    return json.likes || 0;
  } catch (error) {
    // Si el archivo no existe, retornar 0
    return 0;
  }
}

// Función para escribir likes
async function writeLikes(likes: number): Promise<void> {
  await fs.writeFile(LIKES_FILE, JSON.stringify({ likes }, null, 2), 'utf-8');
}

// GET - Obtener el número de likes
export const GET: APIRoute = async () => {
  try {
    const likes = await readLikes();
    return new Response(JSON.stringify({ likes }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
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

