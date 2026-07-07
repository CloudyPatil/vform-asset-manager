const User = require('./User');
const Category = require('./Category');
const Asset = require('./Asset');
const Assignment = require('./Assignment');
const Maintenance = require('./Maintenance');
const AssetRequest = require('./AssetRequest');
const ActivityLog = require('./ActivityLog');

// Asset - Category
Asset.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });
Category.hasMany(Asset, { foreignKey: 'category_id' });

// Assignment associations
Assignment.belongsTo(Asset, { foreignKey: 'asset_id', as: 'asset' });
Assignment.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Assignment.belongsTo(User, { foreignKey: 'assigned_by', as: 'assignedBy' });
Asset.hasMany(Assignment, { foreignKey: 'asset_id' });
User.hasMany(Assignment, { foreignKey: 'user_id' });

// Maintenance
Maintenance.belongsTo(Asset, { foreignKey: 'asset_id', as: 'asset' });
Maintenance.belongsTo(User, { foreignKey: 'reported_by', as: 'reportedBy' });
Asset.hasMany(Maintenance, { foreignKey: 'asset_id' });

// Requests
AssetRequest.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
AssetRequest.belongsTo(User, { foreignKey: 'approved_by', as: 'approvedBy' });
AssetRequest.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

// ActivityLog
ActivityLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = { User, Category, Asset, Assignment, Maintenance, AssetRequest, ActivityLog };