import { Router } from 'express';
import { crearReserva } from '../controllers/reservas.controller.js';

const router = Router();

// POST /api/reservas -> el usuario pulsa "Confirmar reserva"
router.post('/', crearReserva);

export default router;
