const joi = require('joi')
const express = require('express')
const app = express()
app.use(express.json())
exports.userValidator = (req, res, next)=>{
  const schema = joi.object({
    firstName: joi.string().pattern(/^[a-zA-Z]{3,}$/).required().messages({
       "any.required": 'First name is required',
       "string.empty": 'First name cannot be empty',
       "string.pattern.base": 'First name must be at least 3 characters long and contain only letters',
    }),
    lastName: joi.string().pattern(/^[a-zA-Z]{3,}$/).required().messages({
        "any.required": 'Last name is required',
        "string.empty": 'Last name cannot be empty',
        "string.pattern.base": 'Last name must be at least 3 characters long and contain only letters',
     }),
        phoneNumber: joi.string().pattern(/^\d{11,15}$/).required().messages({  
            "any.required": 'Phone number is required',
            "string.empty": 'Phone number cannot be empty',
            "string.pattern.base": 'Phone number must be between 11 and 15 digits',
  }),
        password: joi.string().pattern(/^(?=.*?[A-Z])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&](?=.*?[a-z]).{8,}$/).required().messages({
            "any.required": 'Password is required',
            "string.empty": 'Password cannot be empty',
            "string.pattern.base": 'Password must contain at least one uppercase letter, one lowercase letter, one special character, and be at least 8 characters long'
        }),
        email: joi.string().email().required().messages({
            "any.required": 'Email is required',
            "string.empty": 'Email cannot be empty',
            "string.email": 'Email must be a valid email address'
        }),
    })
    const {error} = schema.validate(req.body);
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })
    }
    next();
}
exports.storeValidator = async (req, res, next) => {
    const schema = joi.object({
        storeName: joi.string().min(3).required().messages({
            "any.required": 'Store name is required',
            "string.empty": 'Store name cannot be empty',
        }),
        storeAddress: joi.string().required(),
        email: joi.string().email().required().messages({
            "any.required": 'Store email is required',
            "string.empty": 'Store email cannot be empty',
        }),
        phoneNumber: joi.string().pattern(/^\d{11,15}$/).required().messages({
            "any.required": 'Store phone number is required',
            "string.empty": 'Store phone number cannot be empty',
            "string.pattern.base": 'Store phone number must be between 11 and 15 digits',
        }),
        userId: joi.string().required(),
    })
    const { error } = schema.validate(req.body);

if (error) {
  return res.status(400).json({
    message: error.details[0].message
  });
}

next();
    
}
