import { cache, CACHE_KEYS } from './cache';

const client_id = import.meta.env.SPOTIFY_CLIENT_ID;
const client_secret = import.meta.env.SPOTIFY_CLIENT_SECRET;
const refresh_token = import.meta.env.SPOTIFY_REFRESH_TOKEN;

const basic = btoa(`${client_id}:${client_secret}`);
const NOW_PLAYING_ENDPOINT = 'https://api.spotify.com/v1/me/player/currently-playing';
const RECENTLY_PLAYED_ENDPOINT = 'https://api.spotify.com/v1/me/player/recently-played?limit=1';
const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';

async function getAccessToken() {
  // Intentar obtener del cache primero (TTL de 50 minutos para tokens)
  const cachedToken = cache.get(CACHE_KEYS.SPOTIFY_ACCESS_TOKEN);
  if (cachedToken) {
    return cachedToken;
  }

  const response = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token,
    }),
  });

  const tokenData = await response.json();
  
  // Cachear el token por 50 minutos (los tokens de Spotify duran 1 hora)
  if (tokenData.access_token) {
    cache.set(CACHE_KEYS.SPOTIFY_ACCESS_TOKEN, tokenData, 50 * 60 * 1000);
  }

  return tokenData;
}

export async function getNowPlaying() {
  return cache.getOrSet(CACHE_KEYS.SPOTIFY_NOW_PLAYING, async () => {
    const { access_token } = await getAccessToken();

    const response = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });

    // Si la respuesta es exitosa, parsear y cachear
    if (response.status === 200) {
      const data = await response.json();
      return { status: 200, data };
    }

    // Si no hay música reproduciéndose, devolver el status
    return { status: response.status, data: null };
  }, 5 * 60 * 1000); // Cache por 5 minutos
}

export async function getRecentlyPlayed() {
  return cache.getOrSet(CACHE_KEYS.SPOTIFY_RECENTLY_PLAYED, async () => {
    const { access_token } = await getAccessToken();

    const response = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });

    // Si la respuesta es exitosa, parsear y cachear
    if (response.status === 200) {
      const data = await response.json();
      return { status: 200, data };
    }

    return { status: response.status, data: null };
  }, 5 * 60 * 1000); // Cache por 5 minutos
}
