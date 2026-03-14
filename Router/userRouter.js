const express = require('express')
const Router = express.Router()
const { createUser, updatedUser, deleteUser } = require('../Controller/userController')
const { userValidator } = require('../middleware/middleware')
const { getAllUsers } = require('../Controller/userController') 
const { getOneUser } = require('../Controller/userController')  
const router = express.Router()

router.post('/create', userValidator, createUser)
router.get('/getAll', getAllUsers)   
router.get('/getOne/:id', getOneUser)
Router.put('/update',updatedUser)
Router.delete('/delete',deleteUser)
module.exports = Router