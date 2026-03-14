const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../Database/database')
const User = require('./user')

class Store extends Model {}
  Store.init({
   id: {
           allowNull: false,
           primaryKey: true,
           type: DataTypes.UUID,
           defaultValue: DataTypes.UUIDV4
         },
         storeName: {
           type: DataTypes.STRING,
           allowNull: false
         },
         storeAddress: {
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
    modelName: 'Store',
    tableName: 'Stores'
  });
   User.hasMany(Store, {
     foreignKey: "userId",
     as : "stores"
     });
   Store.belongsTo(User, { 
    foreignKey: "userId",
    as: "user"
   });

module.exports = Store;