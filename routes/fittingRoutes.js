const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const {
  getFittings,
  createFitting,
  updateFitting,
  deleteFitting
} = require('../controllers/fittingController');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getFittings);
router.post('/', createFitting);
router.put('/:id', updateFitting);
router.delete('/:id', authorizeRoles('admin'), deleteFitting);

module.exports = router;