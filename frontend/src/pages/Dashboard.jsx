import { useState, useEffect } from 'react';
import { ShoppingBag, Calendar, Phone } from 'lucide-react';
import OrderCard from '../components/OrderCard';
import ReservationCard from '../components/ReservationCard';
import CallLog from '../components/CallLog';
import api from '../services/api';
import socketService from '../services/socket';

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [calls, setCalls] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalReservations: 0,
    activeCalls: 0
  });

  useEffect(() => {
    loadData();
    setupWebSocket();

    return () => {
      socketService.disconnect();
    };
  }, []);

  const loadData = async () => {
    try {
      const [ordersData, reservationsData] = await Promise.all([
        api.getOrders(),
        api.getReservations()
      ]);
      setOrders(ordersData);
      setReservations(reservationsData);
      updateStats(ordersData, reservationsData);
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const setupWebSocket = () => {
    const socket = socketService.connect();

    socket.on('new-order', (order) => {
      setOrders((prev) => [order, ...prev]);
      updateStats([order, ...orders], reservations);
    });

    socket.on('new-reservation', (reservation) => {
      setReservations((prev) => [reservation, ...prev]);
      updateStats(orders, [reservation, ...reservations]);
    });

    socket.on('call-update', (callData) => {
      setCalls((prev) => [callData, ...prev].slice(0, 20));
    });

    socket.on('order-updated', (updatedOrder) => {
      setOrders((prev) =>
        prev.map((order) => (order.id === updatedOrder.id ? updatedOrder : order))
      );
    });

    socket.on('reservation-updated', (updatedReservation) => {
      setReservations((prev) =>
        prev.map((res) => (res.id === updatedReservation.id ? updatedReservation : res))
      );
    });

    socket.on('order-deleted', ({ id }) => {
      setOrders((prev) => prev.filter((order) => order.id !== id));
    });

    socket.on('reservation-deleted', ({ id }) => {
      setReservations((prev) => prev.filter((res) => res.id !== id));
    });
  };

  const updateStats = (ordersData, reservationsData) => {
    setStats({
      totalOrders: ordersData.filter((o) => o.status !== 'completed').length,
      totalReservations: reservationsData.filter((r) => r.status === 'confirmed').length,
      activeCalls: 0
    });
  };

  const handleDeleteOrder = async (id) => {
    try {
      await api.deleteOrder(id);
    } catch (error) {
      console.error('Failed to delete order:', error);
    }
  };

  const handleOrderStatusChange = async (id, status) => {
    try {
      await api.updateOrder(id, { status });
    } catch (error) {
      console.error('Failed to update order:', error);
    }
  };

  const handleDeleteReservation = async (id) => {
    try {
      await api.deleteReservation(id);
    } catch (error) {
      console.error('Failed to delete reservation:', error);
    }
  };

  const handleReservationStatusChange = async (id, status) => {
    try {
      await api.updateReservation(id, { status });
    } catch (error) {
      console.error('Failed to update reservation:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Active Orders</p>
              <p className="text-3xl font-bold mt-1">{stats.totalOrders}</p>
            </div>
            <ShoppingBag className="w-12 h-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Reservations</p>
              <p className="text-3xl font-bold mt-1">{stats.totalReservations}</p>
            </div>
            <Calendar className="w-12 h-12 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Recent Calls</p>
              <p className="text-3xl font-bold mt-1">{calls.length}</p>
            </div>
            <Phone className="w-12 h-12 text-green-200" />
          </div>
        </div>
      </div>

      {/* Call Log */}
      <CallLog calls={calls} />

      {/* Orders */}
      <div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <ShoppingBag className="w-6 h-6" />
          Orders
        </h2>
        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
            No orders yet
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onDelete={handleDeleteOrder}
                onStatusChange={handleOrderStatusChange}
              />
            ))}
          </div>
        )}
      </div>

      {/* Reservations */}
      <div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Calendar className="w-6 h-6" />
          Reservations
        </h2>
        {reservations.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
            No reservations yet
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reservations.map((reservation) => (
              <ReservationCard
                key={reservation.id}
                reservation={reservation}
                onDelete={handleDeleteReservation}
                onStatusChange={handleReservationStatusChange}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
