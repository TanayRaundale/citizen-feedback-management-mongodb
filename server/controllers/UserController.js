const asyncHandler = require('express-async-handler')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const {User} = require('../models/UserSchema')
const Feedback = require('../models/FeedbackSchema')
const { authMiddleware } = require('../middlewares/authMiddleware')

const registerUser = asyncHandler(async(req,res)=>
{
    const {name,email,password,contactNumber} = req.body;

    if(!name || !email || !password)
    {
        res.status(400);
        throw new Error('Please fill all the fields');
    }
    
    const euser = await User.findOne({email});

    if(euser)
    {
        res.status(400);
        throw new Error('User already exists with this email');
    }
    else
    {
        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = await User.create({
            name,
            email,
            password:hashedPassword,
            contactNumber
        });
        if(newUser)
        {
            res.status(201).json({
                _id:newUser._id,
                name:newUser.name,
                email:newUser.email,
                contactNumber:newUser.contactNumber
            });
        }
    }
}
)

const loginUser = asyncHandler(async(req,res)=>
{
    const {email,password} = req.body;

    if(!email || !password)
    {
        return res.status(400).json({message:'Please fill all the fields'});
    }

    const user = await User.findOne({email});
    if(!user)
    {
        return res.status(400).json({message:'User does not exist'});
    }
    else{
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch)
        {
            return res.status(400).json({message:'Invalid credentials'});
        }
    const token = jwt.sign(
        {id:user._id},
       process.env.JWT_SECRET,
       {expiresIn:'7d'}
          );

        res.json(
            {
                token,
                user:{
                    _id:user._id,
                    name:user.name,
                    email:user.email,
                }
            }
        )
    }
}
)


const displayUserProfile = asyncHandler(async(req,res)=>
{
    res.json({message:'Welcome to your profile', user:req.user});//req.user is set in authMiddleware
}
)

const gethistory= asyncHandler(async(req,res)=>
{
    const user = await User.findById(req.user._id);
    if(!user)
    {
        return res.status(404).json({message:'User not found'});
    }
    const feedbacks = await Feedback.find({email:user.email});
    if(!feedbacks || feedbacks.length === 0)
    {
        return res.status(404).json({message:'No feedbacks found for this user'});
    }
    else
    {
        res.status(200).json(feedbacks);
    }
    
})
module.exports = {registerUser,loginUser,displayUserProfile,authMiddleware,gethistory};