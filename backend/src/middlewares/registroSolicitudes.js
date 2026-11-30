// Imprime en la terminal lo que entra (solicitud) y lo que sale (respuesta).
// Sirve para ver en vivo la comunicación entre el frontend y el backend.
// También guarda cada línea en backend/logs/solicitudes.log.
// El correo y el teléfono se muestran enmascarados para no exponer datos personales.
import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rutaLog = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'logs', 'solicitudes.log');
mkdirSync(dirname(rutaLog), { recursive: true });

function registrar(linea) {
  console.log(linea);
  appendFileSync(rutaLog, linea + '\n');
}

function enmascarar(datos) {
  const copia = { ...datos };
  if (copia.correo) copia.correo = copia.correo.replace(/^(.).*(@.*)$/, '$1***$2');
  if (copia.telefono) copia.telefono = copia.telefono.replace(/^(\d{3})\d+(\d{2})$/, '$1*****$2');
  return copia;
}

export function registrarSolicitudes(req, res, next) {
  const hora = new Date().toLocaleTimeString('es-EC');
  registrar(`\n[${hora}] --> ${req.method} ${req.originalUrl}`);
  if (req.body && Object.keys(req.body).length > 0) {
    registrar(`    Datos recibidos: ${JSON.stringify(enmascarar(req.body))}`);
  }

  const enviarJson = res.json.bind(res);
  res.json = (cuerpo) => {
    registrar(`[${hora}] <-- ${res.statusCode} ${JSON.stringify(cuerpo)}`);
    return enviarJson(cuerpo);
  };

  next();
}
