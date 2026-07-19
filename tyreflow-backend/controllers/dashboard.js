const Godown = require('../models/Godown');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Inventory = require('../models/Inventory');
const { Op } = require('sequelize');

exports.getDashboardStats = async (req, res) => {
  try {
    const allInventory = await Inventory.findAll();
    const totalStock = allInventory.reduce((sum, item) => sum + item.quantity, 0);

    const lowStockItems = await Inventory.findAll({
      where: { quantity: { [Op.lt]: 10 } },
      include: [
        { model: Godown, attributes: ['name', 'location'] },
        { model: Product, attributes: ['brand', 'size'] },
      ],
    });

    const recentOrders = await Order.findAll({
      order: [['created_at', 'DESC']],
      limit: 5,
    });

    const godowns = await Godown.findAll();
    const godownBreakdown = await Promise.all(
      godowns.map(async (g) => {
        const items = await Inventory.findAll({ where: { godown_id: g.godown_id } });
        const total = items.reduce((sum, i) => sum + i.quantity, 0);
        return { godownName: g.name, totalQuantity: total };
      })
    );

    const totalGodowns = await Godown.count();
    const totalProducts = await Product.count();
    const pendingOrders = await Order.count({ where: { status: 'Pending' } });

    return res.status(200).json({
      totalStock,
      totalGodowns,
      totalProducts,
      pendingOrders,
      lowStockItems,
      recentOrders,
      godownBreakdown,
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return res.status(500).json({ error: 'Failed to load dashboard stats' });
  }
};