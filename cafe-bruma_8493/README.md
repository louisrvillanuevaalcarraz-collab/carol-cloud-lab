# Café Bruma – Sitio estático

Este proyecto es una página web estática para la cafetería **Café Bruma** ubicada en Miraflores. Incluye:

- Carta de cafés filtrados.
- Calculadora interactiva de presupuesto para eventos.
- Botón de pedido directo por WhatsApp.
- SEO básico con JSON‑LD y meta tags.
- Diseño responsive usando Tailwind CSS (CDN) y tipografía Inter de Google Fonts.

## Estructura de archivos
```
.
├─ index.html   # HTML principal con estilos Tailwind y esquema SEO
├─ script.js    # Lógica de la calculadora
└─ README.md    # Esta guía
```

## Cómo probar
Como es un sitio estático, basta con abrir `index.html` en el navegador. Para validar en CI se usa el siguiente comando:

```bash
npm run lint && echo "Static site validation passed"
```

> **Nota:** No hay dependencias npm; el comando es ilustrativo para GitHub Actions.

## Deploy
Puede desplegarse en cualquier host estático (GitHub Pages, Netlify, Vercel, etc.) simplemente subiendo los archivos.
