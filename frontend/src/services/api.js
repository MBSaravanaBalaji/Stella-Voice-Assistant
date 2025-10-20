const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const api = {
  // Menu endpoints
  getMenu: async () => {
    const response = await fetch(`${API_URL}/api/menu`);
    return response.json();
  },

  updateMenu: async (menu) => {
    const response = await fetch(`${API_URL}/api/menu`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(menu)
    });
    return response.json();
  },

  updateItemAvailability: async (itemId, available) => {
    const response = await fetch(`${API_URL}/api/menu/${itemId}/availability`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ available })
    });
    return response.json();
  },

  // Order endpoints
  getOrders: async () => {
    const response = await fetch(`${API_URL}/api/orders`);
    return response.json();
  },

  getOrder: async (id) => {
    const response = await fetch(`${API_URL}/api/orders/${id}`);
    return response.json();
  },

  updateOrder: async (id, data) => {
    const response = await fetch(`${API_URL}/api/orders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  deleteOrder: async (id) => {
    const response = await fetch(`${API_URL}/api/orders/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  },

  // Reservation endpoints
  getReservations: async () => {
    const response = await fetch(`${API_URL}/api/reservations`);
    return response.json();
  },

  getReservation: async (id) => {
    const response = await fetch(`${API_URL}/api/reservations/${id}`);
    return response.json();
  },

  updateReservation: async (id, data) => {
    const response = await fetch(`${API_URL}/api/reservations/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  deleteReservation: async (id) => {
    const response = await fetch(`${API_URL}/api/reservations/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  },

  checkAvailability: async (date, time, partySize) => {
    const response = await fetch(
      `${API_URL}/api/reservations/check-availability?date=${date}&time=${time}&partySize=${partySize}`
    );
    return response.json();
  }
};

export default api;
