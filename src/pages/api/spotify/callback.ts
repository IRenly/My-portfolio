import type { APIRoute } from 'astro';

const client_id = import.meta.env.SPOTIFY_CLIENT_ID;
const client_secret = import.meta.env.SPOTIFY_CLIENT_SECRET;
const redirect_uri = 'http://localhost:4321/api/spotify/callback';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');

  if (!code) {
    return new Response('No code provided', { status: 400 });
  }

  const basic = btoa(`${client_id}:${client_secret}`);
  
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri,
    }),
  });

  const data = await response.json();

  return new Response(
    `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Spotify Authorization</title>
        <style>
          body {
            font-family: system-ui;
            max-width: 600px;
            margin: 50px auto;
            padding: 20px;
            background: #191414;
            color: #1DB954;
          }
          code {
            background: #000;
            padding: 10px;
            display: block;
            margin: 10px 0;
            border-radius: 5px;
            word-break: break-all;
          }
          h1 { color: #1DB954; }
        </style>
      </head>
      <body>
        <h1>✅ Autorización exitosa</h1>
        <p>Copia este REFRESH_TOKEN y pégalo en tu archivo .env:</p>
        <code>${data.refresh_token}</code>
        <p><strong>Access Token (temporal, no lo necesitas guardar):</strong></p>
        <code>${data.access_token}</code>
      </body>
    </html>
    `,
    {
      status: 200,
      headers: {
        'Content-Type': 'text/html',
      },
    }
  );
};
