import type { APIRoute } from 'astro';
import { getDiscordActivity, getPrimaryActivity } from '../../../lib/discord';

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

    // Construir respuesta con actividad
    return new Response(
      JSON.stringify({
        isActive: true,
        status: data.discord_status,
        username: data.discord_user.username,
        avatar: `https://cdn.discordapp.com/avatars/${data.discord_user.id}/${data.discord_user.avatar}.png`,
        activity: {
          name: primaryActivity.name,
          type: primaryActivity.type,
          details: primaryActivity.details,
          state: primaryActivity.state,
          timestamps: primaryActivity.timestamps,
          assets: primaryActivity.assets,
          applicationId: primaryActivity.application_id
        }
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30'
        }
      }
    );
  } catch (error) {
    console.error('Error en API de Discord:', error);
    return new Response(
      JSON.stringify({ 
        isActive: false,
        error: 'Error al obtener actividad' 
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }
};

