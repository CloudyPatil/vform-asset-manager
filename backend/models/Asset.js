const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Asset = sequelize.define('Asset', {
  asset_code: { type: DataTypes.STRING, unique: true },
  name: { type: DataTypes.STRING, allowNull: false },
  category_id: { type: DataTypes.INTEGER },
  description: { type: DataTypes.TEXT },
  purchase_date: { type: DataTypes.DATEONLY },
  purchase_cost: { type: DataTypes.DECIMAL(10, 2) },
  warranty_expiry: { type: DataTypes.DATEONLY },
  condition_status: {
    type: DataTypes.ENUM('new', 'good', 'fair', 'poor', 'damaged'),
    defaultValue: 'new'
  },
  status: {
    type: DataTypes.ENUM('available', 'assigned', 'maintenance', 'retired'),
    defaultValue: 'available'
  },
  location: { type: DataTypes.STRING },
  image_url: { type: DataTypes.STRING },
});

module.exports = Asset;