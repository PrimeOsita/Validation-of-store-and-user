const userModel = require('../models/user.js')
exports.createUser = async (req, res) => {
    try {
        const { firstName, lastName, phoneNumber, password, email } = req.body
        const user = await userModel.create({
            firstName,
            lastName,
            phoneNumber,
            password,
            email,
        })
        res.status(201).json({
            message: 'User created successfully',
            data: user
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
        
    }
}
exports.getAllUsers = async (req, res) => {
    try {
        const users = await userModel.findAll();
        res.status(200).json({
            message: `All users found and the total is ${users.length}`,
            data: users
        }) 
        
    } catch (error) {
        res.status(500).json({
            message: error. message
        })
        
    }
    
};
exports.getOneUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await userModel.findByPk(id);
        if (!user) {
            return res.status(404).json({message: 'User not found'})
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
exports.updatedUser = async (req, res) => {
    try {
        const {id} = req.params;
        const updated = await userModel.update({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            password: req.body.password,
            phoneNumber: req.body.phoneNumber,
            email: req.params.email
        })
        res.status(200).json({
            message: 'User updated successfully',
            data: updated
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }  
};
exports.deleteUser = async (req, res) => {
    try {
        const {id} = req.params;
        if(!id) {
            res.status(404).json({
                message: 'User not found'
            })
             const deleted = userModel.destroy({
                where: {id}
            })
        }res.status(200).json({
            message: 'User deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

