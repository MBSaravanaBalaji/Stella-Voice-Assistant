import orderModel from '../models/orderModel.js';

class OrderController {
  async getOrders(req, res) {
    try {
      const orders = await orderModel.getOrders();
      res.json(orders);
    } catch (error) {
      console.error('Get orders error:', error);
      res.status(500).json({ error: 'Failed to fetch orders' });
    }
  }

  async getOrder(req, res) {
    try {
      const order = await orderModel.getOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      console.error('Get order error:', error);
      res.status(500).json({ error: 'Failed to fetch order' });
    }
  }

  async updateOrder(req, res) {
    try {
      const order = await orderModel.updateOrder(req.params.id, req.body);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      // Emit update to frontend
      if (req.app.get('io')) {
        req.app.get('io').emit('order-updated', order);
      }

      res.json(order);
    } catch (error) {
      console.error('Update order error:', error);
      res.status(500).json({ error: 'Failed to update order' });
    }
  }

  async deleteOrder(req, res) {
    try {
      await orderModel.deleteOrder(req.params.id);

      // Emit deletion to frontend
      if (req.app.get('io')) {
        req.app.get('io').emit('order-deleted', { id: req.params.id });
      }

      res.json({ message: 'Order deleted successfully' });
    } catch (error) {
      console.error('Delete order error:', error);
      res.status(500).json({ error: 'Failed to delete order' });
    }
  }
}

export default new OrderController();
