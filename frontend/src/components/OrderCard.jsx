import { Package, Clock, DollarSign, User, Phone, Trash2 } from 'lucide-react';

export default function OrderCard({ order, onDelete, onStatusChange }) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    preparing: 'bg-blue-100 text-blue-800',
    ready: 'bg-green-100 text-green-800',
    completed: 'bg-gray-100 text-gray-800'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-lg">Order #{order.id.slice(0, 8)}</h3>
        </div>
        <div className="flex gap-2">
          <select
            value={order.status}
            onChange={(e) => onStatusChange(order.id, e.target.value)}
            className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status]}`}
          >
            <option value="pending">Pending</option>
            <option value="preparing">Preparing</option>
            <option value="ready">Ready</option>
            <option value="completed">Completed</option>
          </select>
          <button
            onClick={() => onDelete(order.id)}
            className="text-red-500 hover:text-red-700"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <User className="w-4 h-4" />
          <span>{order.customerName}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Phone className="w-4 h-4" />
          <span>{order.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{new Date(order.createdAt).toLocaleString()}</span>
        </div>
      </div>

      <div className="mt-4 border-t pt-4">
        <h4 className="font-medium mb-2">Items:</h4>
        <ul className="space-y-1 text-sm">
          {order.items?.map((item, idx) => (
            <li key={idx} className="flex justify-between">
              <span>{item.quantity}x {item.name}</span>
              {item.specialRequests && (
                <span className="text-gray-500 italic text-xs">({item.specialRequests})</span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {order.specialRequests && (
        <div className="mt-3 text-sm text-gray-600">
          <strong>Special Requests:</strong> {order.specialRequests}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t pt-4">
        <div className="flex items-center gap-2 font-bold text-lg">
          <DollarSign className="w-5 h-5 text-green-600" />
          <span>${order.total?.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
