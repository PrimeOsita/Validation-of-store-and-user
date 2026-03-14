const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../Database/database')

class User extends Model {}
  User.init({
    id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4

      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false
      },
      
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE
      },
      updatedAt: {
        allowNull: false,
        type:  DataTypes.DATE
      }
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'Users'
  });

module.exports = User;