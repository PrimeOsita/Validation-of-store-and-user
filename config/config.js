const dotenv = require('dotenv')
dotenv.config()
const UserName = process.env.DB_USER
const Password = process.env.DB_PASSWORD
const Database = process.env.DB_NAME
const Host = process.env.DB_HOST

module.exports = {
  "development": {
    "username": UserName,
    "password": Password,
    "database": Database,
    "host": Host,
    "dialect": "mysql"
  },
  "test": {
    "username": "root",
    "password": null,
    "database": "database_test",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "production": {
    "username": "root",
    "password": null,
    "database": "database_production",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}