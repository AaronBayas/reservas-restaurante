import { validarReserva } from '../validators/reserva.validator.js';
import { registrarReserva } from '../db/reservas.repository.js';

// Recibe la solicitud del formulario, la revisa, consulta la base de datos
// y devuelve una respuesta que el frontend sabe mostrar.
export function crearReserva(req, res) {
  // 1. Verificar los datos recibidos
  const errores = validarReserva(req.body);
  if (errores.length > 0) {
    return res.status(400).json({ mensaje: 'Revisa los datos del formulario.', errores });
  }

  // 2. Preparar los datos limpios
  const datos = {
    nombre: req.body.nombre.trim(),
    correo: req.body.correo.trim().toLowerCase(),
    telefono: req.body.telefono,
    fecha: req.body.fecha,
    hora: req.body.hora,
    personas: Number(req.body.personas),
  };

  // 3. Consultar disponibilidad y guardar en la base de datos
  const resultado = registrarReserva(datos);
  if (!resultado) {
    return res.status(409).json({
      mensaje: `No hay mesas libres para ${datos.personas} personas el ${datos.fecha} a las ${datos.hora}. Prueba otro horario.`,
    });
  }

  // 4. Responder con la confirmación
  return res.status(201).json({
    mensaje: 'Reserva confirmada',
    reserva: {
      codigo: resultado.codigo,
      nombre: datos.nombre,
      fecha: datos.fecha,
      hora: datos.hora,
      personas: datos.personas,
      mesa: resultado.mesa,
    },
  });
}
