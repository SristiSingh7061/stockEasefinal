const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const envPath = path.resolve(__dirname, '.env');
dotenv.config({ path: envPath });
const { sequelize, testConnection } = require('./config/db');

// Import models
const Godown = require('./models/Godown');
const Product = require('./models/Product');
const Inventory = require('./models/Inventory');
const Order = require('./models/Order');
const OrderItem = require('./models/OrderItem');
const User = require('./models/User');

// Import routes
const godownRoutes = require('./routes/godownRoutes');
const productRoutes = require('./routes/productRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const whatsappRoutes = require('./routes/whatsappRoutes');
const dashboardRoutes = require('./routes/dashboard');
const authRoutes = require('./routes/authRoutes');

// Import middleware
const protect = require('./middleware/authMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('TyreFlow Backend is running 🚀');
});

app.use('/api/auth', authRoutes);

app.use('/api/godowns', protect, godownRoutes);
app.use('/api/products', protect, productRoutes);
app.use('/api/inventory', protect, inventoryRoutes);
app.use('/api/orders', protect, orderRoutes);
app.use('/api/whatsapp', protect, whatsappRoutes);
app.use('/api/dashboard', protect, dashboardRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await testConnection();

    await sequelize.sync({ alter: true });
    console.log('✅ All models synced — tables created/updated!');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Startup halted due to database error.');
    process.exit(1);
  }
};

startServer();