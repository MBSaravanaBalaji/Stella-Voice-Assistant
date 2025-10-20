import express from 'express';
import menuController from '../controllers/menuController.js';

const router = express.Router();

router.get('/', menuController.getMenu.bind(menuController));
router.put('/', menuController.updateMenu.bind(menuController));
router.patch('/:itemId/availability', menuController.updateItemAvailability.bind(menuController));

export default router;
