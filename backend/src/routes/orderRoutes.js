import express from 'express';
import orderController from '../controllers/orderController.js';

const router = express.Router();

router.get('/', orderController.getOrders.bind(orderController));
router.get('/:id', orderController.getOrder.bind(orderController));
router.put('/:id', orderController.updateOrder.bind(orderController));
router.delete('/:id', orderController.deleteOrder.bind(orderController));

export default router;
