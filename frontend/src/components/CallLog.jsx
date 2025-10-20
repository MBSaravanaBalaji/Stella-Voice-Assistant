import { Phone, MessageCircle } from 'lucide-react';

export default function CallLog({ calls }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Phone className="w-6 h-6 text-blue-600" />
        Recent Calls
      </h2>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {calls.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No recent calls</p>
        ) : (
          calls.map((call, idx) => (
            <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-gray-400 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">
                    <strong>Customer:</strong> {call.userMessage}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Assistant:</strong> {call.assistantMessage}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(call.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
