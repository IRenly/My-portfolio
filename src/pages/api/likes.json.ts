import type { APIRoute } from 'astro';
import { likesService } from '../../db/supabase.js';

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
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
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
    } else if (action === 'decrement') {
      const likesData = await likesService.decrementLikes();
      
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
      // Acción no válida
      return new Response(JSON.stringify({ 
        error: 'Invalid action',
        likes: 0
      }), {
        status: 400,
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