# 🎮 Configuración de Discord Activity

Este portafolio usa **Lanyard API** para mostrar tu actividad de Discord en tiempo real. Es GRATIS y muy fácil de configurar.

## 📋 Pasos para configurar

### 1️⃣ Obtener tu Discord User ID

1. Abre Discord (desktop o web)
2. Ve a **Configuración de Usuario** (⚙️)
3. En **Configuración de la aplicación** > **Avanzado**
4. Activa **Modo Desarrollador**
5. Cierra configuración, haz clic derecho en tu perfil/nombre de usuario
6. Selecciona **Copiar ID**
7. ¡Eso es tu Discord User ID! (algo como: `484422333088661506`)

### 2️⃣ Unirse al servidor de Lanyard

Lanyard necesita que estés en su servidor de Discord para poder rastrear tu actividad:

1. Únete al servidor oficial de Lanyard: **https://discord.gg/lanyard**
2. No necesitas hacer nada más en el servidor, solo estar allí
3. Lanyard automáticamente comenzará a rastrear tu presencia

### 3️⃣ Configurar variables de entorno

1. Crea un archivo `.env` en la raíz del proyecto (copia de `.env.example`)
2. Agrega tu Discord User ID:

```env
DISCORD_USER_ID=484422333088661506
```

### 4️⃣ Probar que funciona

Puedes verificar que Lanyard está rastreando tu actividad visitando:

```
https://api.lanyard.rest/v1/users/484422333088661506
```

Reemplaza `TU_DISCORD_USER_ID` con tu ID real. Deberías ver un JSON con tu información.

### 5️⃣ Reiniciar el servidor de desarrollo

```bash
npm run dev
```

¡Y listo! Ahora tu portfolio mostrará:
- 🎮 Los juegos que estás jugando
- 🎥 Si estás en stream
- 🟢 Tu estado (Online, Ausente, Ocupado)
- ⏱️ Tiempo transcurrido jugando

## ℹ️ Información adicional

### ¿Qué muestra Discord Activity?

El componente mostrará automáticamente:
- **Nombre del juego/actividad**
- **Detalles** (ej: "GTA Online")
- **Estado** (ej: "En Misión")
- **Tiempo jugado** (se actualiza en tiempo real)
- **Imagen del juego** (si está disponible)

### ¿Qué NO mostrará?

- Actividades de Spotify (ya lo tienes en el componente separado)
- Estados personalizados/custom status
- Actividades ocultas

### Privacidad

Lanyard solo rastrea lo que Discord ya muestra públicamente en tu perfil. Si quieres dejar de compartir:
1. Sal del servidor de Lanyard
2. O configura tu actividad como privada en Discord

### Actualización

El componente se actualiza automáticamente cada **15 segundos** para mostrar tu actividad más reciente.

## 🔧 Troubleshooting

**No aparece mi actividad:**
- Verifica que estés en el servidor de Lanyard
- Asegúrate de que tu Discord User ID sea correcto
- Confirma que tu actividad sea pública en Discord
- Espera 1-2 minutos después de unirte al servidor de Lanyard

**Aparece "Sin actividad" pero estoy jugando:**
- Discord puede tardar unos segundos en detectar el juego
- Algunos juegos no son detectados automáticamente por Discord
- Verifica que el juego esté en la lista de juegos reconocidos de Discord

## 🎨 Personalización

Puedes modificar el componente `DiscordActivity.astro` para:
- Cambiar colores y estilos
- Ajustar el intervalo de actualización (línea con `setInterval`)
- Mostrar más o menos información
- Agregar botones de acción (ej: "Pedir unirse")

---

¿Necesitas ayuda? Revisa la documentación de Lanyard: https://github.com/Phineas/lanyard

