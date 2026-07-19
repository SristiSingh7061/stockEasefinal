const Godown = require('../models/Godown');

exports.createGodown = async (req, res) => {
  try {
    const { name, location } = req.body;
    const godown = await Godown.create({ name, location });
    res.status(201).json(godown);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllGodowns = async (req, res) => {
  try {
    const godowns = await Godown.findAll();
    res.status(200).json(godowns);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getGodownById = async (req, res) => {
  try {
    const godown = await Godown.findByPk(req.params.id);
    if (!godown) return res.status(404).json({ error: 'Godown not found' });
    res.status(200).json(godown);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateGodown = async (req, res) => {
  try {
    const godown = await Godown.findByPk(req.params.id);
    if (!godown) return res.status(404).json({ error: 'Godown not found' });
    const { name, location } = req.body;
    await godown.update({ name, location });
    res.status(200).json(godown);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteGodown = async (req, res) => {
  try {
    const godown = await Godown.findByPk(req.params.id);
    if (!godown) return res.status(404).json({ error: 'Godown not found' });
    await godown.destroy();
    res.status(200).json({ message: 'Godown deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};