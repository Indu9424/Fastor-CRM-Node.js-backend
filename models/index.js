const sequelize = require('../config/database');
const Employee = require('./employee');
const Enquiry = require('./enquiry');

Employee.hasMany(Enquiry, { foreignKey: 'counselorId', as: 'enquiries' });
Enquiry.belongsTo(Employee, { foreignKey: 'counselorId', as: 'counselor' });

module.exports = { sequelize, Employee, Enquiry };
