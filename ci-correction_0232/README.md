# CI Correction

Este proyecto contiene únicamente los archivos necesarios para que GitHub Actions ejecute con éxito la fase de compilación.

- **package.json** define el script `build` que ejecuta `node index.js`.
- **index.js** muestra un mensaje en la consola y finaliza sin errores.

El flujo de CI recomendado:
```bash
npm ci
npm run build
```
