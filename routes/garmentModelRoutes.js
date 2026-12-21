const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const {
  getGarmentModels,
  createGarmentModel,
  updateGarmentModel,
  deleteGarmentModel
} = require('../controller/garmentModelController');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getGarmentModels);
router.post('/', authorizeRoles('admin'), createGarmentModel);
router.put('/:id', authorizeRoles('admin'), updateGarmentModel);
router.delete('/:id', authorizeRoles('admin'), deleteGarmentModel);

module.exports = router;