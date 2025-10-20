import menuModel from '../models/menuModel.js';

class MenuController {
  async getMenu(req, res) {
    try {
      const menu = await menuModel.getMenu();
      res.json(menu);
    } catch (error) {
      console.error('Get menu error:', error);
      res.status(500).json({ error: 'Failed to fetch menu' });
    }
  }

  async updateMenu(req, res) {
    try {
      const menu = await menuModel.updateMenu(req.body);
      res.json(menu);
    } catch (error) {
      console.error('Update menu error:', error);
      res.status(500).json({ error: 'Failed to update menu' });
    }
  }

  async updateItemAvailability(req, res) {
    try {
      const { itemId } = req.params;
      const { available } = req.body;
      const item = await menuModel.updateItemAvailability(itemId, available);

      if (!item) {
        return res.status(404).json({ error: 'Item not found' });
      }

      res.json(item);
    } catch (error) {
      console.error('Update availability error:', error);
      res.status(500).json({ error: 'Failed to update availability' });
    }
  }
}

export default new MenuController();
