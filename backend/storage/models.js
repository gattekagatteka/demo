const { DataTypes } = require('sequelize');
const sequelize = require('./database');

const Brand = sequelize.define('Brand', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
}, { timestamps: false });

const CarModel = sequelize.define('CarModel', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
}, { timestamps: false });

Brand.hasMany(CarModel, { foreignKey: 'brandId', as: 'models', onDelete: 'CASCADE' });
CarModel.belongsTo(Brand, { foreignKey: 'brandId', as: 'brand' });

module.exports = { sequelize, Brand, CarModel, User };