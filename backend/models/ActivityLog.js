const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ActivityLog = sequelize.define('ActivityLog', {
  user_id: { type: DataTypes.INTEGER },
  action: { type: DataTypes.STRING },
  entity_type: { type: DataTypes.STRING },
  entity_id: { type: DataTypes.INTEGER },
});

module.exports = ActivityLog;