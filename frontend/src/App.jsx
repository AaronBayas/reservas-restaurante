import { useState } from 'react';
import FormularioReserva from './components/FormularioReserva.jsx';
import ConfirmacionReserva from './components/ConfirmacionReserva.jsx';

// App decide qué se ve: el formulario o la confirmación.
export default function App() {
  const [reservaConfirmada, setReservaConfirmada] = useState(null);

  return (
    <div className="pagina">
      <header className="encabezado">
        <h1>La Casona</h1>
        <p>Cocina de la costa · Reserva tu mesa en línea</p>
      </header>

      <main className="tarjeta">
        {reservaConfirmada ? (
          <ConfirmacionReserva
            reserva={reservaConfirmada}
            onNuevaReserva={() => setReservaConfirmada(null)}
          />
        ) : (
          <FormularioReserva onReservaConfirmada={setReservaConfirmada} />
        )}
      </main>

      <footer className="pie">Proyecto académico · Datos de ejemplo</footer>
    </div>
  );
}
