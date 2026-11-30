import { listarReservas } from '../db/reservas.repository.js';

// Muestra en la terminal lo que hay guardado en la tabla "reservas"
const reservas = listarReservas();

if (reservas.length === 0) {
  console.log('Todavía no hay reservas registradas.');
} else {
  console.log(`Reservas guardadas en backend/data/reservas.db (${reservas.length}):`);
  console.table(reservas);
}
