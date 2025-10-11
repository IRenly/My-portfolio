import type { APIRoute } from 'astro';
import { discordActivityService } from '../../../db/supabase.js';

// GET - Obtener la última actividad de Discord
export const GET: APIRoute = async () => {
  try {
    const response = await getDiscordActivity();

    if (!response || !response.success) {
      return new Response(
        JSON.stringify({ 
          isActive: false,
          message: 'No se pudo obtener la actividad de Discord' 
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=120'
          }
        }
      );
    }

    const { data } = response;
    const primaryActivity = getPrimaryActivity(data.activities);

    // Si no hay actividad principal (solo custom status o nada)
    if (!primaryActivity) {
      return new Response(
        JSON.stringify({
          isActive: false,
          status: data.discord_status,
          username: data.discord_user.username,
          avatar: `https://cdn.discordapp.com/avatars/${data.discord_user.id}/${data.discord_user.avatar}.png`
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=120'
          }
        }
      );
    }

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