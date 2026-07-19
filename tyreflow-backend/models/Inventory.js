const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Godown = require('./Godown');
const Product = require('./Product');

const Inventory = sequelize.define('Inventory', {
  inventory_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    allowNull: false,
  },
}, {
  tableName: 'inventory',
  timestamps: false,
});

Godown.hasMany(Inventory, { foreignKey: 'godown_id' });
Inventory.belongsTo(Godown, { foreignKey: 'godown_id' });

Product.hasMany(Inventory, { foreignKey: 'product_id' });
Inventory.belongsTo(Product, { foreignKey: 'product_id' });

module.exports = Inventory;