const express = require('express');
const router = express.Router();
const {
  createInventory,
  getAllInventory,
  getInventoryById,
  updateInventory,
  deleteInventory,
  getLowStock,
  transferStock,
} = require('../controllers/inventoryController');

router.post('/', createInventory);
router.get('/', getAllInventory);
router.get('/low-stock', getLowStock);
router.get('/:id', getInventoryById);
router.put('/:id', updateInventory);
router.delete('/:id', deleteInventory);
router.post('/transfer', transferStock);

module.exports = router;
