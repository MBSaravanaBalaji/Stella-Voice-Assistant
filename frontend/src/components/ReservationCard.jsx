import { Calendar, Clock, Users, User, Phone, Trash2 } from 'lucide-react';

export default function ReservationCard({ reservation, onDelete, onStatusChange }) {
  const statusColors = {
    confirmed: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    cancelled: 'bg-red-100 text-red-800',
    completed: 'bg-gray-100 text-gray-800'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-lg">Reservation #{reservation.id.slice(0, 8)}</h3>
        </div>
        <div className="flex gap-2">
          <select
            value={reservation.status}
            onChange={(e) => onStatusChange(reservation.id, e.target.value)}
            className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[reservation.status]}`}
          >
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button
            onClick={() => onDelete(reservation.id)}
            className="text-red-500 hover:text-red-700"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <User className="w-4 h-4" />
          <span>{reservation.name}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Phone className="w-4 h-4" />
          <span>{reservation.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>{reservation.date}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{reservation.time}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Users className="w-4 h-4" />
          <span>{reservation.partySize} people</span>
        </div>
      </div>

      {reservation.specialRequests && (
        <div className="mt-4 border-t pt-4 text-sm text-gray-600">
          <strong>Special Requests:</strong> {reservation.specialRequests}
        </div>
      )}
    </div>
  );
}
