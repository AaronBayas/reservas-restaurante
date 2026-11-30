import { useState } from 'react';
import { enviarReserva } from '../services/reservasApi.js';

const HORARIOS = ['12:00', '12:30', '13:00', '13:30', '14:00', '19:00', '19:30', '20:00', '20:30', '21:00'];
const hoy = new Date().toLocaleDateString('en-CA');

const VACIO = { nombre: '', correo: '', telefono: '', fecha: '', hora: '', personas: '2' };

export default function FormularioReserva({ onReservaConfirmada }) {
  // Estado: lo que el usuario va escribiendo en cada campo
  const [datos, setDatos] = useState(VACIO);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  // Cada vez que el usuario escribe, se actualiza el campo correspondiente
  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setDatos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  // Al pulsar "Confirmar reserva"
  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError(null);
    setEnviando(true);
    try {
      const reserva = await enviarReserva({ ...datos, personas: Number(datos.personas) });
      onReservaConfirmada(reserva);
    } catch (err) {
      setError({ mensaje: err.message, detalles: err.detalles ?? [] });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={manejarEnvio} className="formulario">
      <h2>Hacer una reserva</h2>

      <label>
        Nombre completo
        <input name="nombre" value={datos.nombre} onChange={manejarCambio} required minLength={3} />
      </label>

      <div className="fila">
        <label>
          Correo electrónico
          <input type="email" name="correo" value={datos.correo} onChange={manejarCambio} required />
        </label>
        <label>
          Teléfono
          <input name="telefono" value={datos.telefono} onChange={manejarCambio}
            required pattern="09[0-9]{8}" placeholder="09XXXXXXXX" />
        </label>
      </div>

      <div className="fila">
        <label>
          Fecha
          <input type="date" name="fecha" min={hoy} value={datos.fecha} onChange={manejarCambio} required />
        </label>
        <label>
          Hora
          <select name="hora" value={datos.hora} onChange={manejarCambio} required>
            <option value="">Elige un horario</option>
            {HORARIOS.map((h) => <option key={h} value={h}>{h}</option>)}
          </select>
        </label>
        <label>
          Personas
          <select name="personas" value={datos.personas} onChange={manejarCambio}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>

      {error && (
        <div className="alerta" role="alert">
          <strong>{error.mensaje}</strong>
          {error.detalles.length > 0 && (
            <ul>{error.detalles.map((d) => <li key={d}>{d}</li>)}</ul>
          )}
        </div>
      )}

      <button type="submit" disabled={enviando}>
        {enviando ? 'Enviando…' : 'Confirmar reserva'}
      </button>
    </form>
  );
}
