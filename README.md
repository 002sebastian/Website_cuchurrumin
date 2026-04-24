# 💕 Regalo de Cumpleaños — Guía completa

## 📁 Estructura de carpetas

```
regalo-cumpleanos/
│
├── index.html                 ← Archivo principal
│
├── css/
│   └── style.css              ← Todos los estilos y responsive
│
├── js/
│   ├── app.js                 ← Lógica: navegación, juego, contador
│   └── animaciones.js         ← Corazones, lluvia, confetti
│
├── assets/
│   ├── fonts/
│   │   ├── Boldins.ttf        ← ⚠️ DEBES colocar tu archivo aquí
│   │   └── Boldins.otf        ← ⚠️ DEBES colocar tu archivo aquí
│   └── img/
│       └── (vacío — imágenes cargadas por URL)
│
└── README.md                  ← Este archivo
```

---

## 🔤 Cómo agregar la tipografía Boldins

1. Toma los archivos `Boldins.ttf` y `Boldins.otf` que ya descargaste
2. Colócalos dentro de la carpeta `assets/fonts/`
3. El CSS ya está listo para usarlos — no necesitas cambiar nada más

> Si los archivos no están, la página usa **Pacifico** (Google Fonts) automáticamente como fallback. Se ve muy similar.

---

## 🖼️ Imágenes de Hello Kitty

Las imágenes se cargan desde pngimg.com (URLs públicas).
Si alguna no carga (por bloqueo del servidor), la página muestra
un SVG de respaldo automáticamente.

**Imágenes usadas:**
- Bienvenida: `hello_kitty_PNG17.png` — Hello Kitty clásica
- Carta: `hello_kitty_PNG9.png` — HK decorativa lateral (solo desktop)
- Sorpresas: `hello_kitty_PNG7.png` — HK lateral izquierda (solo desktop)
- Final: `hello_kitty_PNG2.png` — HK festiva

---

## 💻 Probar en tu computador

Solo abre `index.html` en tu navegador (doble clic).
**No necesitas instalar nada.**

---

## 🚀 Subir a GitHub Pages

### Paso 1 — Crear el repositorio
1. Entra a [github.com](https://github.com) e inicia sesión
2. Botón verde **"New"** o **"New repository"**
3. Nombre: `regalo-cumpleanos` (o el que quieras)
4. Visibilidad: **Public**
5. Click en **"Create repository"**

### Paso 2 — Subir los archivos
**Desde la web (más fácil):**
1. En tu nuevo repo, click en **"uploading an existing file"**
2. Arrastra TODA la carpeta (o los archivos uno por uno manteniendo la estructura)
3. Escribe un mensaje como "Subiendo mi regalo 💕"
4. Click **"Commit changes"**

> ⚠️ Importante: mantén la estructura de carpetas exacta como está.
> GitHub Pages sirve los archivos tal cual los subas.

**Con Git (si lo tienes instalado):**
```bash
cd regalo-cumpleanos
git init
git add .
git commit -m "Mi regalo especial 💕"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/regalo-cumpleanos.git
git push -u origin main
```

### Paso 3 — Activar GitHub Pages
1. En tu repositorio → pestaña **Settings**
2. Menú izquierdo → **Pages**
3. En "Branch" selecciona `main` y carpeta `/ (root)`
4. Click **Save**
5. Espera 1-2 minutos
6. Tu página estará en: **`https://TU_USUARIO.github.io/regalo-cumpleanos/`**

---

## ✏️ Personalizar los mensajes

**Carta (pantalla 2):**
Abre `index.html`, busca los `<p class="parrafo-carta">` y cambia el texto.

**Botones sorpresa (pantalla 3):**
Busca los botones con `class="btn-sorpresa"` y edita el atributo `data-mensaje="..."`.

**Fecha del contador:**
En `js/app.js` busca:
```javascript
const fechaInicio = new Date('2025-04-03T00:00:00');
```
Cámbiala por la fecha real (formato `YYYY-MM-DD`).

---

## 📱 Diseño responsive incluido

| Dispositivo      | Comportamiento                                      |
|------------------|-----------------------------------------------------|
| Móvil (< 600px)  | Imágenes HK grandes, botones en grilla 2x2, todo centrado |
| Tablet (600-900px) | Similar al móvil, HK decorativas ocultas          |
| Desktop (> 900px)| HK decorativas aparecen en los laterales, botones en fila |

---

Hecho con 💖 para alguien muy especial.
