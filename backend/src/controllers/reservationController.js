import reservationModel from '../models/reservationModel.js';

class ReservationController {
  async getReservations(req, res) {
    try {
      const reservations = await reservationModel.getReservations();
      res.json(reservations);
    } catch (error) {
      console.error('Get reservations error:', error);
      res.status(500).json({ error: 'Failed to fetch reservations' });
    }
  }

  async getReservation(req, res) {
    try {
      const reservation = await reservationModel.getReservationById(req.params.id);
      if (!reservation) {
        return res.status(404).json({ error: 'Reservation not found' });
      }
      res.json(reservation);
    } catch (error) {
      console.error('Get reservation error:', error);
      res.status(500).json({ error: 'Failed to fetch reservation' });
    }
  }

  async updateReservation(req, res) {
    try {
      const reservation = await reservationModel.updateReservation(req.params.id, req.body);
      if (!reservation) {
        return res.status(404).json({ error: 'Reservation not found' });
      }

      // Emit update to frontend
      if (req.app.get('io')) {
        req.app.get('io').emit('reservation-updated', reservation);
      }

      res.json(reservation);
    } catch (error) {
      console.error('Update reservation error:', error);
      res.status(500).json({ error: 'Failed to update reservation' });
    }
  }

  async deleteReservation(req, res) {
    try {
      await reservationModel.deleteReservation(req.params.id);

      // Emit deletion to frontend
      if (req.app.get('io')) {
        req.app.get('io').emit('reservation-deleted', { id: req.params.id });
      }

      res.json({ message: 'Reservation deleted successfully' });
    } catch (error) {
      console.error('Delete reservation error:', error);
      res.status(500).json({ error: 'Failed to delete reservation' });
    }
  }

  async checkAvailability(req, res) {
    try {
      const { date, time, partySize } = req.query;
      const available = await reservationModel.checkAvailability(date, time, parseInt(partySize));
      res.json({ available });
    } catch (error) {
      console.error('Check availability error:', error);
      res.status(500).json({ error: 'Failed to check availability' });
    }
  }
}

export default new ReservationController();
