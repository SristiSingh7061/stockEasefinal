const express = require('express');
const router = express.Router();
const {
  createGodown,
  getAllGodowns,
  getGodownById,
  updateGodown,
  deleteGodown,
} = require('../controllers/godownController');

router.post('/', createGodown);
router.get('/', getAllGodowns);
router.get('/:id', getGodownById);
router.put('/:id', updateGodown);
router.delete('/:id', deleteGodown);

module.exports = router;
