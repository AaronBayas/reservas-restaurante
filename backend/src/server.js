import express from 'express';
import cors from 'cors';
import reservasRoutes from './routes/reservas.routes.js';
import { registrarSolicitudes } from './middlewares/registroSolicitudes.js';

const app = express();
const PUERTO = process.env.PORT || 3001;

// Permite que el frontend (http://localhost:5173) llame a esta API
app.use(cors({ origin: 'http://localhost:5173' }));

// Convierte el cuerpo JSON de la solicitud en un objeto (req.body)
app.use(express.json());

// Muestra en la terminal cada solicitud que llega y la respuesta que sale
app.use(registrarSolicitudes);

// Ruta de prueba para saber si el servidor está encendido
app.get('/api/salud', (req, res) => {
  res.json({ estado: 'ok', servicio: 'reservas-backend' });
});

// Todas las rutas de reservas cuelgan de /api/reservas
app.use('/api/reservas', reservasRoutes);

// Manejador de errores inesperados: nunca se envía el detalle técnico al usuario
app.use((err, req, res, next) => {
  console.error('Error no controlado:', err.message);
  res.status(500).json({ mensaje: 'Ocurrió un problema en el servidor. Intenta de nuevo.' });
});

app.listen(PUERTO, () => {
  console.log(`API de reservas escuchando en http://localhost:${PUERTO}`);
});
