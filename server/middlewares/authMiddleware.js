const jwt = require('jsonwebtoken')
const asyncHandler = require('express-async-handler')
const {User} = require('../models/UserSchema')
const Admin = require('../models/AdminSchema')
const authMiddleware= asyncHandler(async(req,res,next)=>//for normal users
{
   const token = req.headers.authorization?.split(" ")[1];
   if(!token)
   {
     return res.status(401).json({message:'No token, authorization denied'});
   }
   const decoded = jwt.verify(token,process.env.JWT_SECRET);


   req.user = await User.findById(decoded.id).select('-password');
   next();
   
}

)
const authMiddlewareAdmin= asyncHandler(async(req,res,next)=>
{
 const token = req.headers.authorization?.split(" ")[1];
   if(!token)
   {
     return res.status(401).json({message:'No token, authorization denied'});
   }
   const decoded = jwt.verify(token,process.env.JWT_SECRET);


   req.admin = await Admin.findById(decoded.id).select('-password');

   next();
})



module.exports = {authMiddleware,authMiddlewareAdmin};