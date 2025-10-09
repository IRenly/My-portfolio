# 🎮 Game Icons Directory

Esta carpeta contiene iconos locales de juegos para usar como fallback cuando las CDN externas fallan.

## 📁 Estructura Recomendada

```
public/game-icons/
├── valorant.png
├── league-of-legends.png
├── gta-v.png
└── ...
```

## 🔧 Cómo Agregar un Icono Local

### 1. Descarga o crea el icono
- Tamaño recomendado: 512x512px o mayor
- Formato: PNG con fondo transparente (ideal)
- Calidad: Alta resolución

### 2. Guarda el archivo aquí
```
public/game-icons/nombre-del-juego.png
```

### 3. Actualiza el mapeo en `DiscordActivity.astro`

Cambia la URL del juego para usar la imagen local:

```typescript
// Antes (CDN externa)
'VALORANT': 'https://some-cdn.com/valorant.png',

// Después (imagen local)
'VALORANT': '/game-icons/valorant.png',
```

## 🎯 Ejemplo para VALORANT

Si la URL actual de VALORANT falla:

1. Descarga el logo oficial de VALORANT (busca en Google: "valorant logo png")
2. Guárdalo como: `public/game-icons/valorant.png`
3. En `DiscordActivity.astro`, cambia:
   ```typescript
   'VALORANT': '/game-icons/valorant.png',
   ```

## ✅ Ventajas de Usar Imágenes Locales

- ✅ **100% confiable** - No depende de CDNs externos
- ✅ **Más rápido** - Sirve desde tu propio servidor
- ✅ **Sin errores CORS** - No hay problemas de permisos
- ✅ **Control total** - Puedes optimizar el tamaño y formato

## 📦 Iconos Recomendados para Descargar

### VALORANT
- Buscar: "valorant icon transparent png"
- Sitio oficial: https://playvalorant.com/
- Tamaño: 512x512px mínimo

### Otros Juegos Populares
- **League of Legends**: Logo del puño
- **GTA V**: Logo con el "V" estilizado
- **Fortnite**: Llama morada característica
- **Minecraft**: Bloque de tierra característico

## 🔍 Dónde Encontrar Buenos Iconos

1. **Sitios oficiales del juego**
2. **Steam** - Iconos de juegos en la tienda
3. **Epic Games Store** - Logos oficiales
4. **Google Images** - Buscar "[juego] icon transparent png"
5. **Wikia/Fandom** - Wikis de juegos tienen logos oficiales

---

💡 **Tip**: Siempre intenta primero con la CDN externa. Solo usa imágenes locales si la CDN falla frecuentemente.

