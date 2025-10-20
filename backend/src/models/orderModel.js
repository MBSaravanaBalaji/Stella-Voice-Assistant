import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ORDERS_FILE = path.join(__dirname, '../../data/orders.json');

class OrderModel {
  async ensureOrdersFile() {
    try {
      await fs.access(ORDERS_FILE);
    } catch {
      await fs.writeFile(ORDERS_FILE, JSON.stringify([], null, 2));
    }
  }

  async getOrders() {
    await this.ensureOrdersFile();
    const data = await fs.readFile(ORDERS_FILE, 'utf-8');
    return JSON.parse(data);
  }

  async createOrder(orderData) {
    const orders = await this.getOrders();
    const order = {
      id: uuidv4(),
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    orders.push(order);
    await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));
    return order;
  }

  async getOrderById(orderId) {
    const orders = await this.getOrders();
    return orders.find(order => order.id === orderId);
  }

  async updateOrder(orderId, updates) {
    const orders = await this.getOrders();
    const index = orders.findIndex(order => order.id === orderId);
    if (index === -1) return null;

    orders[index] = {
      ...orders[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));
    return orders[index];
  }

  async deleteOrder(orderId) {
    const orders = await this.getOrders();
    const filtered = orders.filter(order => order.id !== orderId);
    await fs.writeFile(ORDERS_FILE, JSON.stringify(filtered, null, 2));
    return true;
  }
}

export default new OrderModel();
