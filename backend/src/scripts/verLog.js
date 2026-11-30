import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Muestra las últimas líneas del registro de solicitudes (backend/logs/solicitudes.log)
const rutaLog = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'logs', 'solicitudes.log');

if (!existsSync(rutaLog)) {
  console.log('Aún no hay solicitudes registradas. Haz una reserva desde el formulario.');
} else {
  const lineas = readFileSync(rutaLog, 'utf8').trim().split('\n');
  console.log('Últimas solicitudes recibidas por el backend:\n');
  console.log(lineas.slice(-12).join('\n'));
}
