// Muestra el resultado que devolvió el backend (respuesta 201)
export default function ConfirmacionReserva({ reserva, onNuevaReserva }) {
  const fecha = new Date(`${reserva.fecha}T00:00:00`).toLocaleDateString('es-EC', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
  const fechaLegible = fecha.charAt(0).toUpperCase() + fecha.slice(1);

  return (
    <section className="confirmacion">
      <p className="sello">Reserva confirmada</p>
      <h2>{reserva.codigo}</h2>
      <p>Gracias, {reserva.nombre}. Te esperamos.</p>

      <dl className="resumen">
        <dt>Fecha</dt><dd>{fechaLegible}</dd>
        <dt>Hora</dt><dd>{reserva.hora}</dd>
        <dt>Personas</dt><dd>{reserva.personas}</dd>
        <dt>Mesa asignada</dt><dd>N.º {reserva.mesa}</dd>
      </dl>

      <button type="button" className="secundario" onClick={onNuevaReserva}>
        Hacer otra reserva
      </button>
    </section>
  );
}
