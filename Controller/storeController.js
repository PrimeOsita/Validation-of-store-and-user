const storeModel = require('../models/store');
exports.createStore = async (req, res) => {
  try {
      const { storeName, storeAddress, email, phoneNumber} = req.body;
      const userId = req.userId
   const credentials = await storeModel.create({
         storeName,
         storeAddress,
         email: email.toLowerCase(),
         phoneNumber,
         userId
    });
    res.status(201).json({
      message: "Store created successfully",
      data:credentials
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating store",
      error: error.message
    });
  }
};
exports.updateStore = async (req, res) => {
  try {
      const { id } = req.params
    if (!id) {
        res.status(404).json({
            message: "Store does not exist"
        })
    }
    const updated = await storeModel.update({
        storeName: req.body.storeName,
        storeAddress: req.body.storeAddress,
        email: req.body.email,
        phoneNumber: req.body.phoneNumber
    })
    if (updated > 0) {
        res.status(200).json({
            message: "updated successfully"
        })
    }
  } catch (error) {
    res.status(500).json({
        error: error.message
    })
  }
};
exports.deletStore = async (req, res) => {
    try {
        const {id} = req.params;
        if(!id) {
            res.status(400).json({
                message: 'Store not found'
            })
            const deleted = storeModel.destroy({
                where: {id}
            })
        }res.status(200).json({
            message: 'Store deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }    
}
exports.getAllStores = async (req, res) => {
    try {
        const stores = storeModel.findAll()
        res.status(200).json({
            message: 'All stores data retrived successfully',
            data: stores
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        }) 
    }
};
exports.getOneStore = async (req, res) => {
    try {
        const {id} = req.params
        if(!id) {
            res.status(400).json({
                message: 'Store does not exist'
            })
        }
    } catch (error) {
        res.status(500).json({
            error: error.message
        })   
    }
}
