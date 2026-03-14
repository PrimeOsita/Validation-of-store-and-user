const express = require('express')
const sequelize = require('./Database/database')
const PORT = 7788
const app = express();
app.use(express.json())
const userRouter = require('./Router/userRouter')
const storeRouter = require('./Router/storeRouter')
app.use( userRouter)
app.use( storeRouter)
const database = async ()=>{
    try {
        await sequelize.authenticate();
        console.log('Connection established successfully')
    } catch (error) {
        console.log('error connecting with the database', error.message)
    }
}
    database()

app.listen(PORT, () => {
    console.log(`My server is running on port: ${PORT}`)
})