const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Assignment = sequelize.define('Assignment', {
  asset_id: { type: DataTypes.INTEGER },
  user_id: { type: DataTypes.INTEGER },
  assigned_by: { type: DataTypes.INTEGER },
  assigned_date: { type: DataTypes.DATEONLY },
  expected_return_date: { type: DataTypes.DATEONLY },
  actual_return_date: { type: DataTypes.DATEONLY },
  status: {
    type: DataTypes.ENUM('active', 'returned', 'overdue'),
    defaultValue: 'active'
  },
  notes: { type: DataTypes.TEXT },
});

module.exports = Assignment;