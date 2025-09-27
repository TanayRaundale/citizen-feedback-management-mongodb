const mongoose = require('mongoose');
const Feedback  = require('../models/FeedbackSchema');
const asyncHandler = require('express-async-handler');


const createFeedback = asyncHandler(async (req, res) => {
  try {
    const { name, email, department, message, latitude, longitude } = req.body;

    // If images were uploaded, get their paths
    const imagePaths = req.files ? req.files.map((file) => file.path) : [];

    const newFeedback = await Feedback.create({
      name,
      email,
      department,
      message,
      images: imagePaths, // 🆕 Store uploaded image paths
      location: {
        latitude: latitude || null,
        longitude: longitude || null,
      },
    });

    res.status(201).json({
      success: true,
      message: "Feedback created successfully",
      data: newFeedback,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});



const getFeedback = asyncHandler(async(req,res)=>
{
    const feedbacks = await Feedback.find();
    res.status(200).json(feedbacks);
})

const updateFeedbackStatus = asyncHandler(async (req, res) => {
  const io = req.io;
  const { id } = req.params;
  const { status } = req.body;

  const feedback = await Feedback.findById(id);
  if (!feedback) {
    return res.status(404).json({ message: 'Feedback not found' });
  }

  feedback.status = status;
  await feedback.save(); // ensures validators run

  res.status(200).json({
      message: 'Feedback status updated successfully',
      feedback, // optional, useful for frontend update
    });
    const notification = {
    feedbackId: feedback._id,                     // so frontend can link to the feedback
    message: `Your feedback "${feedback.message.slice(0,50)}..." is now "${status}"`,
    status: feedback.status,                      // current status
    date: new Date(),                             // timestamp
  };

    io.to(feedback.email).emit("feedbackStatusUpdate",notification);
  }); 

const deletefeedback = asyncHandler(async(req,res)=>{
  const io = req.io;

    const {id} = req.params;
    const feedback = await Feedback.findByIdAndDelete(id);
    if(!feedback){
        res.status(404).json({message:'Feedback not found'});
    }   
    else
    {
        res.status(200).json({message:'Feedback deleted successfully',deletefeedback});
    }
     const notification = {
    feedbackId: feedback._id,                     // so frontend can link to the feedback
    message: `Your feedback "${feedback.message.slice(0,50)}..." has been deleted by admin.`,
    status: feedback.status,                      // current status
    date: new Date(),                             // timestamp
  };

  io.to(feedback.email).emit("feedbackStatusUpdate", notification);
}
);

const  getfeedbackbydepartment = asyncHandler(async(req,res)=>{
    const department = req.admin.department;

    const feedback  =  await Feedback.find({department});
     if(!feedback){
        res.status(404).json({message:'Feedback not found'});
    }   
    else
    {
          res.json(feedback);
    }

})
module.exports = {
    createFeedback,getFeedback,updateFeedbackStatus,deletefeedback,getfeedbackbydepartment};
