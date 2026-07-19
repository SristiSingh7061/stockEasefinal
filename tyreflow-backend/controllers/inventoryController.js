const Inventory = require('../models/Inventory');
const Godown = require('../models/Godown');
const Product = require('../models/Product');
const { Op } = require('sequelize');

exports.createInventory = async (req, res) => {
  try {
    const { godown_id, product_id, quantity } = req.body;
    const inventory = await Inventory.create({ godown_id, product_id, quantity });
    res.status(201).json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllInventory = async (req, res) => {
  try {
    const inventory = await Inventory.findAll({
      include: [
        { model: Godown, attributes: ['name', 'location'] },
        { model: Product, attributes: ['brand', 'size', 'price'] },
      ],
    });
    res.status(200).json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getInventoryById = async (req, res) => {
  try {
    const inventory = await Inventory.findByPk(req.params.id, {
      include: [
        { model: Godown, attributes: ['name', 'location'] },
        { model: Product, attributes: ['brand', 'size', 'price'] },
      ],
    });
    if (!inventory) return res.status(404).json({ error: 'Inventory record not found' });
    res.status(200).json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateInventory = async (req, res) => {
  try {
    const inventory = await Inventory.findByPk(req.params.id);
    if (!inventory) return res.status(404).json({ error: 'Inventory record not found' });
    const { quantity } = req.body;
    await inventory.update({ quantity });
    res.status(200).json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteInventory = async (req, res) => {
  try {
    const inventory = await Inventory.findByPk(req.params.id);
    if (!inventory) return res.status(404).json({ error: 'Inventory record not found' });
    await inventory.destroy();
    res.status(200).json({ message: 'Inventory record deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getLowStock = async (req, res) => {
  try {
    const lowStock = await Inventory.findAll({
      where: { quantity: { [Op.lt]: 10 } },
      include: [
        { model: Godown, attributes: ['name', 'location'] },
        { model: Product, attributes: ['brand', 'size', 'price'] },
      ],
    });
    res.status(200).json(lowStock);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.transferStock = async (req, res) => {
  const { from_godown_id, to_godown_id, product_id, quantity } = req.body;

  if (from_godown_id === to_godown_id) {
    return res.status(400).json({ error: 'Source and destination godowns cannot be the same' });
  }

  const t = await Inventory.sequelize.transaction();

  try {
    const sourceInventory = await Inventory.findOne({
      where: { godown_id: from_godown_id, product_id },
      transaction: t,
    });

    if (!sourceInventory || sourceInventory.quantity < quantity) {
      await t.rollback();
      return res.status(400).json({ error: 'Insufficient stock in source godown' });
    }

    sourceInventory.quantity -= quantity;
    await sourceInventory.save({ transaction: t });

    let destInventory = await Inventory.findOne({
      where: { godown_id: to_godown_id, product_id },
      transaction: t,
    });

    if (destInventory) {
      destInventory.quantity += quantity;
      await destInventory.save({ transaction: t });
    } else {
      destInventory = await Inventory.create(
        { godown_id: to_godown_id, product_id, quantity },
        { transaction: t }
      );
    }

    await t.commit();

    res.status(200).json({
      message: 'Stock transferred successfully',
      source: sourceInventory,
      destination: destInventory,
    });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
};