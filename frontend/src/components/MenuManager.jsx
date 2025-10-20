import { useState, useEffect } from 'react';
import { Utensils, ToggleLeft, ToggleRight } from 'lucide-react';
import api from '../services/api';

export default function MenuManager() {
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    try {
      const data = await api.getMenu();
      setMenu(data);
    } catch (error) {
      console.error('Failed to load menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleAvailability = async (itemId, currentStatus) => {
    try {
      await api.updateItemAvailability(itemId, !currentStatus);
      await loadMenu();
    } catch (error) {
      console.error('Failed to update availability:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading menu...</div>;
  }

  return (
    <div className="space-y-6">
      {menu && Object.entries(menu).map(([category, items]) => (
        <div key={category} className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 capitalize">
            <Utensils className="w-6 h-6 text-orange-600" />
            {category}
          </h2>
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
              >
                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-600">${item.price.toFixed(2)}</div>
                </div>
                <button
                  onClick={() => toggleAvailability(item.id, item.available)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors"
                >
                  {item.available ? (
                    <>
                      <ToggleRight className="w-6 h-6 text-green-600" />
                      <span className="text-green-600 font-medium">Available</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="w-6 h-6 text-gray-400" />
                      <span className="text-gray-400 font-medium">Unavailable</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
