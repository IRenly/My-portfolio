import type { APIRoute } from 'astro';
import { discordActivityService } from '../../../db/supabase.js';

// GET - Obtener la última actividad de Discord
export const GET: APIRoute = async () => {
  try {
    const activity = await discordActivityService.getDiscordActivity();
    
    return new Response(JSON.stringify(activity || null), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }
    });
  } catch (error) {
    console.error('Error al obtener actividad de Discord:', error);
    
    return new Response(JSON.stringify({ 
      error: 'Failed to get Discord activity'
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

// POST - Actualizar actividad de Discord
export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const activity = await discordActivityService.updateDiscordActivity(body);
    
    return new Response(JSON.stringify(activity), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }
    });
  } catch (error) {
    console.error('Error al actualizar actividad de Discord:', error);
    
    return new Response(JSON.stringify({ 
      error: 'Failed to update Discord activity'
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