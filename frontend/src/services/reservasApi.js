// Única función que habla con el backend.
// Envía los datos del formulario como JSON y devuelve la respuesta ya interpretada.

export async function enviarReserva(datos) {
  const respuesta = await fetch('/api/reservas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });

  const cuerpo = await respuesta.json();

  if (!respuesta.ok) {
    // 400 = datos inválidos, 409 = no hay mesa libre, 500 = error del servidor
    const error = new Error(cuerpo.mensaje || 'No se pudo completar la reserva.');
    error.detalles = cuerpo.errores || [];
    throw error;
  }

  return cuerpo.reserva; // 201 = reserva creada
}
