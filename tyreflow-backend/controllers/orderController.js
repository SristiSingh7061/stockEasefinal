const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Inventory = require('../models/Inventory');

exports.createOrder = async (req, res) => {
  try {
    const { customer_name, customer_phone, status } = req.body;
    const order = await Order.create({ customer_name, customer_phone, status });
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    const { customer_name, customer_phone, status } = req.body;
    const wasNotDelivered = order.status !== 'Delivered';

    await order.update({ customer_name, customer_phone, status });

    if (status === 'Delivered' && wasNotDelivered) {
      const items = await OrderItem.findAll({ where: { order_id: order.order_id } });

      for (const item of items) {
        const inventory = await Inventory.findOne({ where: { product_id: item.product_id } });
        if (inventory) {
          inventory.quantity = Math.max(0, inventory.quantity - item.quantity);
          await inventory.save();
        }
      }
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    await order.destroy();
    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};