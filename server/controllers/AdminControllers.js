const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Admin = require('../models/AdminSchema');
const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');

// Register a new admin
const registerAdmin = async(req,res)=>
{
    const {username,email,password,department} = req.body;
    if(!username || !email || !password || !department)
    {
        return res.status(400).json({message:'Please fill all the fields'});
    }
    const admin = await Admin.create(
        {
            username,
            email,
            password: await bcrypt.hash(password,10),
            department
        }
    )
    if(admin)
    {
        return res.status(201).json({message:'Admin registered successfully'});
    }
    return res.status(500).json({message:'Failed to register admin'});
}



const loginAdmin = asyncHandler(async(req,res)=>
{
    const {email,password} = req.body;

    if(!email || !password)
    {
        return res.status(400).json({message:'Please fill all the fields'});
    }

    const admin = await Admin.findOne({email});
    if(!admin)
    {
        return res.status(400).json({message:'Admin does not exist'});
    }
    else{
        const isMatch = await bcrypt.compare(password,admin.password);
        if(!isMatch)
        {
            return res.status(400).json({message:'Invalid credentials'});
        }
    const token = jwt.sign(
        {id:admin._id},
       process.env.JWT_SECRET,
       {expiresIn:'7d'}
          );

        res.json(
            {
                token, 
                admin:{
                    id:admin._id,
                    name:admin.username,
                    email:admin.email,
                }
            }
        )
    }
}
)
module.exports = {registerAdmin, loginAdmin};