import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MENU_FILE = path.join(__dirname, '../../data/menu.json');

// Default menu items
const DEFAULT_MENU = {
  appetizers: [
    { id: 'app1', name: 'Garlic Bread', price: 6.99, available: true },
    { id: 'app2', name: 'Mozzarella Sticks', price: 8.99, available: true },
    { id: 'app3', name: 'Chicken Wings', price: 12.99, available: true }
  ],
  mains: [
    { id: 'main1', name: 'Margherita Pizza', price: 14.99, available: true },
    { id: 'main2', name: 'Pepperoni Pizza', price: 16.99, available: true },
    { id: 'main3', name: 'Spaghetti Carbonara', price: 15.99, available: true },
    { id: 'main4', name: 'Grilled Chicken Sandwich', price: 13.99, available: true },
    { id: 'main5', name: 'Caesar Salad', price: 11.99, available: true }
  ],
  drinks: [
    { id: 'drink1', name: 'Coca Cola', price: 2.99, available: true },
    { id: 'drink2', name: 'Lemonade', price: 3.99, available: true },
    { id: 'drink3', name: 'Iced Tea', price: 2.99, available: true }
  ],
  desserts: [
    { id: 'dess1', name: 'Tiramisu', price: 7.99, available: true },
    { id: 'dess2', name: 'Chocolate Cake', price: 6.99, available: true }
  ]
};

class MenuModel {
  async ensureMenuFile() {
    try {
      await fs.access(MENU_FILE);
    } catch {
      await fs.writeFile(MENU_FILE, JSON.stringify(DEFAULT_MENU, null, 2));
    }
  }

  async getMenu() {
    await this.ensureMenuFile();
    const data = await fs.readFile(MENU_FILE, 'utf-8');
    return JSON.parse(data);
  }

  async updateMenu(menu) {
    await fs.writeFile(MENU_FILE, JSON.stringify(menu, null, 2));
    return menu;
  }

  async getAvailableItems() {
    const menu = await this.getMenu();
    const available = {};
    for (const [category, items] of Object.entries(menu)) {
      available[category] = items.filter(item => item.available);
    }
    return available;
  }

  async updateItemAvailability(itemId, available) {
    const menu = await this.getMenu();
    for (const category of Object.values(menu)) {
      const item = category.find(i => i.id === itemId);
      if (item) {
        item.available = available;
        await this.updateMenu(menu);
        return item;
      }
    }
    return null;
  }
}

export default new MenuModel();
