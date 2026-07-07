const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AssetRequest = sequelize.define('AssetRequest', {
  user_id: { type: DataTypes.INTEGER },
  category_id: { type: DataTypes.INTEGER },
  request_description: { type: DataTypes.TEXT },
  priority: {
    type: DataTypes.ENUM('low', 'medium', 'high'),
    defaultValue: 'medium'
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected', 'fulfilled'),
    defaultValue: 'pending'
  },
  approved_by: { type: DataTypes.INTEGER },
});

module.exports = AssetRequest;