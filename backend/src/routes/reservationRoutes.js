import express from 'express';
import reservationController from '../controllers/reservationController.js';

const router = express.Router();

router.get('/', reservationController.getReservations.bind(reservationController));
router.get('/check-availability', reservationController.checkAvailability.bind(reservationController));
router.get('/:id', reservationController.getReservation.bind(reservationController));
router.put('/:id', reservationController.updateReservation.bind(reservationController));
router.delete('/:id', reservationController.deleteReservation.bind(reservationController));

export default router;
