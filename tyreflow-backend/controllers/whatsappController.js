const Product = require('../models/Product');
const Inventory = require('../models/Inventory');
const Godown = require('../models/Godown');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');

exports.parseWhatsAppOrder = async (req, res) => {
  try {
    const { message, customer_name, customer_phone } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const regex = /(\d+)\s*(?:pieces?|pcs?)?\s*of\s+([A-Za-z]+)\s+([\dRr\/\.]+)/i;
    const match = message.match(regex);

    if (!match) {
      return res.status(400).json({
        error: 'Could not parse message. Expected format: "Need <qty> pieces of <Brand> <Size>"',
      });
    }

    const quantity = parseInt(match[1]);
    const brand = match[2];
    const size = match[3];

    const product = await Product.findOne({ where: { brand, size } });

    if (!product) {
      return res.status(404).json({
        error: `No matching product found for brand "${brand}" and size "${size}"`,
      });
    }

    const inventory = await Inventory.findOne({
      where: { product_id: product.product_id },
      include: [{ model: Godown, attributes: ['name', 'location'] }],
    });

    if (!inventory || inventory.quantity < quantity) {
      return res.status(400).json({
        error: 'Insufficient stock available for this product in any godown',
        parsed: { brand, size, quantity },
      });
    }

    const order = await Order.create({
      customer_name: customer_name || 'Unknown',
      customer_phone: customer_phone || '',
      status: 'Pending',
    });

    const orderItem = await OrderItem.create({
      order_id: order.order_id,
      product_id: product.product_id,
      quantity,
      price_at_order: product.price,
    });

    res.status(201).json({
      message: 'Draft order created successfully',
      parsed: { brand, size, quantity },
      matched_product: product,
      available_godown: inventory.Godown,
      order,
      orderItem,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};