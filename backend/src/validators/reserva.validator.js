// Reglas del negocio que el servidor revisa SIEMPRE,
// aunque el formulario ya haya hecho su propia validación.

const HORA_APERTURA = '12:00';
const HORA_ULTIMO_TURNO = '21:00';
const MAX_PERSONAS = 8;

export function validarReserva(datos) {
  const errores = [];
  const { nombre, correo, telefono, fecha, hora, personas } = datos ?? {};

  if (!nombre || nombre.trim().length < 3) {
    errores.push('El nombre debe tener al menos 3 letras.');
  }

  if (!correo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    errores.push('El correo electrónico no es válido.');
  }

  if (!telefono || !/^09\d{8}$/.test(telefono)) {
    errores.push('El teléfono debe tener 10 dígitos y empezar con 09.');
  }

  const hoy = new Date().toLocaleDateString('en-CA'); // fecha local en formato AAAA-MM-DD
  if (!fecha || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    errores.push('La fecha no es válida.');
  } else if (fecha < hoy) {
    errores.push('No se puede reservar en una fecha pasada.');
  }

  if (!hora || !/^\d{2}:\d{2}$/.test(hora) || hora < HORA_APERTURA || hora > HORA_ULTIMO_TURNO) {
    errores.push(`La hora debe estar entre ${HORA_APERTURA} y ${HORA_ULTIMO_TURNO}.`);
  }

  const cantidad = Number(personas);
  if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > MAX_PERSONAS) {
    errores.push(`El número de personas debe estar entre 1 y ${MAX_PERSONAS}.`);
  }

  return errores;
}
