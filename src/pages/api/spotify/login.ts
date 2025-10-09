import type { APIRoute } from 'astro';

const client_id = import.meta.env.SPOTIFY_CLIENT_ID;
const redirect_uri = 'http://localhost:4321/api/spotify/callback';

const scope = 'user-read-currently-playing user-read-playback-state';

export const prerender = false;

export const GET: APIRoute = async () => {
    const params = new URLSearchParams({
        response_type: 'code',
        client_id: client_id,
        scope: scope,
        redirect_uri: redirect_uri,
    });

    return Response.redirect(`https://accounts.spotify.com/authorize?${params.toString()}`);
};
