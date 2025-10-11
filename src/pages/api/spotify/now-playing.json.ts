import type { APIRoute } from 'astro';
import { getNowPlaying, getRecentlyPlayed } from '../../../lib/spotify';

export const GET: APIRoute = async () => {
  // Primero intentar obtener la canción actual
  const cachedResponse = await getNowPlaying();

  // Si está reproduciendo algo ahora
  if (cachedResponse.status === 200 && cachedResponse.data) {
    const song = cachedResponse.data;
    
    if (song.item) {
      const isPlaying = song.is_playing;
      const title = song.item.name;
      const artist = song.item.artists.map((_artist: any) => _artist.name).join(', ');
      const album = song.item.album.name;
      const albumImageUrl = song.item.album.images[0].url;
      const songUrl = song.item.external_urls.spotify;
      const duration = song.item.duration_ms;
      const progress = song.progress_ms;

      return new Response(
        JSON.stringify({
          isPlaying,
          title,
          artist,
          album,
          albumImageUrl,
          songUrl,
          duration,
          progress,
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=120',
          },
        }
      );
    }
  }

  // Si no está reproduciendo, obtener la última canción escuchada
  const recentCachedResponse = await getRecentlyPlayed();

  if (recentCachedResponse.status === 200 && recentCachedResponse.data) {
    const data = recentCachedResponse.data;
    
    if (data.items && data.items.length > 0) {
      const lastTrack = data.items[0].track;
      
      return new Response(
        JSON.stringify({
          isPlaying: false,
          title: lastTrack.name,
          artist: lastTrack.artists.map((_artist: any) => _artist.name).join(', '),
          album: lastTrack.album.name,
          albumImageUrl: lastTrack.album.images[0].url,
          songUrl: lastTrack.external_urls.spotify,
          duration: lastTrack.duration_ms,
          progress: 0, // No hay progreso si no está reproduciendo
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=120',
          },
        }
      );
    }
  }

  // Si todo falla, devolver que no hay música
  return new Response(JSON.stringify({ isPlaying: false, noData: true }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
    },
  });
};
