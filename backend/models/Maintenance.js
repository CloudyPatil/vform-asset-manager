const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Maintenance = sequelize.define('Maintenance', {
  asset_id: { type: DataTypes.INTEGER },
  reported_by: { type: DataTypes.INTEGER },
  issue_description: { type: DataTypes.TEXT },
  maintenance_date: { type: DataTypes.DATEONLY },
  resolved_date: { type: DataTypes.DATEONLY },
  cost: { type: DataTypes.DECIMAL(10, 2) },
  status: {
    type: DataTypes.ENUM('pending', 'in_progress', 'completed'),
    defaultValue: 'pending'
  },
});

module.exports = Maintenance;