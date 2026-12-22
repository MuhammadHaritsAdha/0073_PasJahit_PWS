const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer
} = require('../controllers/customerController');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getCustomers);
router.post('/', createCustomer);
router.put('/:id', updateCustomer);
router.delete('/:id', authorizeRoles('admin'), deleteCustomer);

module.exports = router;