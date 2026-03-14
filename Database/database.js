const {Sequelize} = require('sequelize')
const dotenv = require('dotenv')
dotenv.config()
const UserName = process.env.DB_USER
const Password = process.env.DB_PASSWORD
const Database = process.env.DB_NAME
const Host = process.env.DB_HOST

// Option 3: Passing parameters separately (other dialects)
const sequelize = new Sequelize(Database, UserName, Password, {
  host: Host,
  dialect: 'mysql'
});
module.exports = sequelize;