import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const RESERVATIONS_FILE = path.join(__dirname, '../../data/reservations.json');

class ReservationModel {
  async ensureReservationsFile() {
    try {
      await fs.access(RESERVATIONS_FILE);
    } catch {
      await fs.writeFile(RESERVATIONS_FILE, JSON.stringify([], null, 2));
    }
  }

  async getReservations() {
    await this.ensureReservationsFile();
    const data = await fs.readFile(RESERVATIONS_FILE, 'utf-8');
    return JSON.parse(data);
  }

  async createReservation(reservationData) {
    const reservations = await this.getReservations();
    const reservation = {
      id: uuidv4(),
      ...reservationData,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    reservations.push(reservation);
    await fs.writeFile(RESERVATIONS_FILE, JSON.stringify(reservations, null, 2));
    return reservation;
  }

  async getReservationById(reservationId) {
    const reservations = await this.getReservations();
    return reservations.find(res => res.id === reservationId);
  }

  async updateReservation(reservationId, updates) {
    const reservations = await this.getReservations();
    const index = reservations.findIndex(res => res.id === reservationId);
    if (index === -1) return null;

    reservations[index] = {
      ...reservations[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    await fs.writeFile(RESERVATIONS_FILE, JSON.stringify(reservations, null, 2));
    return reservations[index];
  }

  async deleteReservation(reservationId) {
    const reservations = await this.getReservations();
    const filtered = reservations.filter(res => res.id !== reservationId);
    await fs.writeFile(RESERVATIONS_FILE, JSON.stringify(filtered, null, 2));
    return true;
  }

  async checkAvailability(date, time, partySize) {
    const reservations = await this.getReservations();
    const existing = reservations.filter(res =>
      res.date === date && res.time === time && res.status === 'confirmed'
    );
    // Simple logic: max 50 seats, each reservation takes seats
    const totalSeats = existing.reduce((sum, res) => sum + res.partySize, 0);
    return (totalSeats + partySize) <= 50;
  }
}

export default new ReservationModel();
