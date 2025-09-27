const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const multer = require('multer');
const { authMiddleware } = require('../middlewares/authMiddleware');
const {
  createFeedback,
 
} = require('../controllers/FeedbackControllers');
const { registerUser, loginUser, displayUserProfile,gethistory } = require('../controllers/UserController');

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"), // folder to save images
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname), // unique filenames
});

const upload = multer({ storage });

//----------------------------------------userROutes--------------------------------------------
router.post('/createfeedback', authMiddleware, upload.array("images"), asyncHandler(createFeedback));
router.post('/registerUser', asyncHandler(registerUser));
router.post('/loginUser', asyncHandler(loginUser));
router.get('/profile', authMiddleware, displayUserProfile);
router.get('/gethistory', authMiddleware, gethistory);


module.exports = router;
