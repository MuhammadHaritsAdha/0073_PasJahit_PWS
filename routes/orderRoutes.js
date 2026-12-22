const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { getOrders, createOrder, updateOrder, deleteOrder } = require('../controllers/orderController');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getOrders);
router.post('/', createOrder);
router.put('/:id', updateOrder);
router.delete('/:id', authorizeRoles('admin'), deleteOrder);

module.exports = router;