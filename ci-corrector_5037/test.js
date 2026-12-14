// test.js – pruebas simples para validar que el proyecto se ejecuta correctamente
const { execSync } = require('child_process');
try {
  const output = execSync('node index.js', { encoding: 'utf8' }).trim();
  if (output !== 'Compilación exitosa: CI pasa sin errores') {
    console.error('Error: salida inesperada');
    process.exit(1);
  }
  console.log('Todas las pruebas pasaron');
} catch (err) {
  console.error('Fallo en la ejecución:', err);
  process.exit(1);
}