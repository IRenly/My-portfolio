# 🔐 Configuración de Variables de Entorno

Este archivo documenta todas las variables de entorno necesarias para el portafolio.

## 📋 Archivo `.env` Requerido

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
# ===========================================
# SPOTIFY API CONFIGURATION
# ===========================================
# Configuración para integración con Spotify
# Tutorial: https://developer.spotify.com/documentation/web-api/

SPOTIFY_CLIENT_ID=your_spotify_client_id_here
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret_here
SPOTIFY_REFRESH_TOKEN=your_spotify_refresh_token_here

# ===========================================
# DISCORD ACTIVITY CONFIGURATION
# ===========================================
# Configuración para mostrar actividad de Discord en tiempo real
# Usa Lanyard API (servicio gratuito)

DISCORD_USER_ID=your_discord_user_id_here
```

---

## 🎵 Configuración de Spotify

### 1. Crear Aplicación en Spotify Developer

1. Ve a https://developer.spotify.com/dashboard
2. Inicia sesión con tu cuenta de Spotify
3. Clic en **"Create an App"**
4. Llena el formulario:
   - **App name**: Mi Portfolio
   - **App description**: Integración de Spotify en mi portfolio personal
   - **Redirect URIs**: `http://localhost:3000/callback`
5. Acepta los términos y crea la app

### 2. Obtener Client ID y Client Secret

1. En el dashboard de tu app, encontrarás:
   - **Client ID**: Cópialo directamente
   - **Client Secret**: Clic en "Show Client Secret" y cópialo

### 3. Obtener Refresh Token

Necesitas autorizar tu aplicación para acceder a tu cuenta:

1. Construye esta URL (reemplaza `CLIENT_ID`):
```
https://accounts.spotify.com/authorize?client_id=CLIENT_ID&response_type=code&redirect_uri=http://localhost:3000/callback&scope=user-read-currently-playing user-read-playback-state user-read-recently-played
```

2. Abre la URL en tu navegador
3. Autoriza la aplicación
4. Serás redirigido a una página que no existe - **está bien**
5. Copia el `code` de la URL (después de `?code=`)

6. Usa este código para obtener el refresh token:
```bash
curl -X POST "https://accounts.spotify.com/api/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=authorization_code" \
  -d "code=TU_CODIGO_AQUI" \
  -d "redirect_uri=http://localhost:3000/callback" \
  -d "client_id=TU_CLIENT_ID" \
  -d "client_secret=TU_CLIENT_SECRET"
```

7. En la respuesta JSON, copia el `refresh_token`

---

## 🎮 Configuración de Discord

### 1. Obtener tu Discord User ID

1. **Activar Modo Desarrollador:**
   - Abre Discord
   - Ve a **Configuración de Usuario** (⚙️)
   - Selecciona **Avanzado** (en la sección "Configuración de la aplicación")
   - Activa **Modo Desarrollador**

2. **Copiar tu User ID:**
   - Cierra configuración
   - Haz clic derecho en tu nombre de usuario/perfil
   - Selecciona **Copiar ID**
   - Pégalo en la variable `DISCORD_USER_ID`

### 2. Unirse al Servidor de Lanyard

**Lanyard** es un servicio gratuito que rastrea tu presencia de Discord en tiempo real.

1. Únete al servidor oficial: https://discord.gg/lanyard
2. **No necesitas hacer nada más** - solo estar en el servidor
3. Lanyard automáticamente comenzará a rastrear tu actividad

### 3. Verificar que Funciona

Puedes probar que Lanyard está rastreando tu actividad visitando:

```
https://api.lanyard.rest/v1/users/TU_DISCORD_USER_ID
```

Deberías ver un JSON con tu información de Discord.

---

## 🚀 Configuración para Producción

### Vercel

1. Ve a tu proyecto en Vercel
2. **Settings** > **Environment Variables**
3. Agrega cada variable con su valor

### Netlify

1. Ve a tu sitio en Netlify
2. **Site settings** > **Environment variables**
3. Agrega cada variable con su valor

### Railway / Render

Ambos tienen secciones de "Environment Variables" en la configuración del proyecto.

---

## 🔒 Seguridad

### ⚠️ IMPORTANTE

- **NUNCA** compartas tu archivo `.env`
- **NUNCA** subas `.env` a Git (ya está en `.gitignore`)
- **NUNCA** expongas tus Client Secret o Refresh Tokens públicamente
- **SIEMPRE** usa variables de entorno en producción

### ✅ Buenas Prácticas

1. Usa `.env` solo para desarrollo local
2. En producción, configura las variables en tu hosting
3. Rota tus tokens periódicamente
4. No uses las mismas credenciales para desarrollo y producción

---

## 🧪 Verificar Configuración

### Test Spotify

Inicia tu servidor de desarrollo:
```bash
npm run dev
```

Visita: http://localhost:4321/api/spotify/now-playing.json

Deberías ver:
- Si está reproduciendo: Información de la canción actual
- Si no está reproduciendo: Última canción escuchada

### Test Discord

Visita: http://localhost:4321/api/discord/activity.json

Deberías ver:
- Si estás jugando: Información del juego actual
- Si no estás jugando: Estado offline/sin actividad

---

## 📚 Documentación Adicional

- **Spotify API**: Ver documentación en https://developer.spotify.com/documentation/web-api/
- **Discord/Lanyard**: Ver `DISCORD_SETUP.md`
- **Iconos de Juegos**: Ver `public/game-icons/README.md`

---

## ❓ Solución de Problemas

### Spotify no muestra nada

1. Verifica que las credenciales sean correctas
2. Asegúrate de haber autorizado los scopes necesarios
3. El refresh token puede expirar - genera uno nuevo

### Discord no muestra actividad

1. Verifica que tu User ID sea correcto
2. Asegúrate de estar en el servidor de Lanyard
3. Espera 1-2 minutos después de unirte al servidor

### Variables no se cargan

1. Reinicia el servidor de desarrollo
2. Verifica que el archivo se llame exactamente `.env`
3. No uses comillas en los valores de las variables

---

¿Necesitas ayuda? Revisa la documentación oficial o abre un issue en el repositorio.


