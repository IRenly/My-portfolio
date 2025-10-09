# 🎵 Configuración de Spotify Integration

Esta guía te ayudará a configurar la integración de Spotify en tu portfolio para mostrar en tiempo real la canción que estás escuchando.

## 📋 Requisitos Previos

- Una cuenta de Spotify (gratuita o premium)
- Acceso al [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)

## 🚀 Pasos de Configuración

### 1. Crear una Aplicación en Spotify

1. Ve a [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Inicia sesión con tu cuenta de Spotify
3. Haz clic en **"Create app"**
4. Completa el formulario:
   - **App name**: `My Portfolio Spotify Integration` (o el nombre que prefieras)
   - **App description**: `Show currently playing track on my portfolio`
   - **Website**: `http://localhost:4321` (o tu dominio en producción)
   - **Redirect URIs**: `http://localhost:4321/api/spotify/callback`
   - **APIs used**: Marca ✅ **Web API**
5. Acepta los términos y haz clic en **"Save"**

### 2. Obtener las Credenciales

1. En la página de tu app, haz clic en **"Settings"**
2. Copia el **Client ID**
3. Haz clic en **"View client secret"** y copia el **Client Secret**
4. Abre el archivo `.env` en la raíz del proyecto
5. Pega tus credenciales:

```env
SPOTIFY_CLIENT_ID=tu_client_id_aqui
SPOTIFY_CLIENT_SECRET=tu_client_secret_aqui
SPOTIFY_REFRESH_TOKEN=lo_obtendremos_en_el_siguiente_paso
```

### 3. Obtener el Refresh Token

Este paso es necesario para que tu app pueda acceder a tu información de Spotify sin que tengas que autenticarte cada vez.

1. Asegúrate de que el servidor de desarrollo esté corriendo:
   ```bash
   bun dev
   ```

2. Abre tu navegador y visita:
   ```
   http://localhost:4321/api/spotify/login
   ```

3. Serás redirigido a Spotify para autorizar la aplicación. Haz clic en **"Agree"** o **"Aceptar"**

4. Serás redirigido de vuelta a tu app con una página que muestra tu **REFRESH_TOKEN**

5. Copia el `REFRESH_TOKEN` y pégalo en tu archivo `.env`:
   ```env
   SPOTIFY_REFRESH_TOKEN=tu_refresh_token_obtenido
   ```

6. **Reinicia el servidor de desarrollo** para que cargue las nuevas variables:
   ```bash
   # Detén el servidor (Ctrl+C) y vuelve a iniciarlo
   bun dev
   ```

### 4. Verificar que Funciona

1. Abre Spotify en cualquier dispositivo (móvil, desktop, web)
2. Reproduce una canción
3. Visita tu portfolio en `http://localhost:4321`
4. Deberías ver la canción actual en la sección de Spotify con:
   - Portada del álbum
   - Nombre de la canción
   - Nombre del artista
   - Barra de progreso
   - Animación de "reproduciendo"

## 🎨 Características

- ✅ Muestra la canción actual en tiempo real
- ✅ Actualización automática cada 5 segundos
- ✅ Animación de barras cuando estás escuchando
- ✅ Barra de progreso de la canción
- ✅ Link directo a Spotify al hacer clic
- ✅ Mensaje cuando no estás escuchando nada
- ✅ Diseño estilo Discord

## 🌐 Despliegue en Producción

Cuando despliegues tu portfolio en producción (Vercel, Netlify, etc.):

1. **Actualiza la Redirect URI en Spotify:**
   - Ve al [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Selecciona tu app
   - Ve a **Settings**
   - En **Redirect URIs** agrega: `https://tudominio.com/api/spotify/callback`
   - Guarda los cambios

2. **Configura las variables de entorno en tu plataforma:**
   - En Vercel/Netlify/etc., ve a la configuración de variables de entorno
   - Agrega las mismas 3 variables:
     - `SPOTIFY_CLIENT_ID`
     - `SPOTIFY_CLIENT_SECRET`
     - `SPOTIFY_REFRESH_TOKEN`

3. **Redespliega tu sitio**

## 🔒 Seguridad

- ❌ **NUNCA** commitees el archivo `.env` a Git
- ✅ El `.env` ya está incluido en `.gitignore`
- ✅ Usa `.env.example` como plantilla para otros desarrolladores
- ✅ El `REFRESH_TOKEN` no expira (pero puedes revocarlo desde Spotify)

## 🐛 Solución de Problemas

### "No estoy escuchando nada ahora" (pero sí estás escuchando)

- Verifica que las 3 variables en `.env` estén configuradas correctamente
- Reinicia el servidor de desarrollo
- Asegúrate de que Spotify esté reproduciendo activamente (no en pausa)
- Revisa la consola del navegador para ver errores

### Error 401 Unauthorized

- Tu `REFRESH_TOKEN` puede estar mal configurado
- Vuelve a hacer el proceso de autorización visitando `/api/spotify/login`
- Copia el nuevo `REFRESH_TOKEN`

### Error 403 Forbidden

- Verifica que tu app de Spotify tenga los permisos correctos
- Asegúrate de haber marcado **Web API** al crear la app

## 📚 Referencias

- [Spotify Web API Documentation](https://developer.spotify.com/documentation/web-api)
- [Get Currently Playing Track](https://developer.spotify.com/documentation/web-api/reference/get-the-users-currently-playing-track)

---

¡Disfruta mostrando tu música favorita en tu portfolio! 🎵
