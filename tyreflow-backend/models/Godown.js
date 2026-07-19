const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Godown = sequelize.define('Godown', {
  godown_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING(255),
  },
}, {
  tableName: 'godowns',
  timestamps: false,
});

module.exports = Godown;