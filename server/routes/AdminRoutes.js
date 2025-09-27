const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const multer = require('multer');
const { authMiddleware, authMiddlewareAdmin } = require('../middlewares/authMiddleware');
const {
  createFeedback,
  getFeedback,
  updateFeedbackStatus,
  deletefeedback,
  getfeedbackbydepartment,
} = require('../controllers/FeedbackControllers');
const { registerAdmin,loginAdmin } = require('../controllers/AdminControllers');

// Multer setup for file uploads


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"), // folder to save images
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname), // unique filenames
});

const upload = multer({ storage });



router.post('/registeradmin',asyncHandler(registerAdmin));
router.post('/adminlogin',asyncHandler(loginAdmin));


router.get('/getfeedback', asyncHandler(getFeedback));
router.patch('/updatefeedback/:id', asyncHandler(updateFeedbackStatus));
router.delete('/deletefeedback/:id', asyncHandler(deletefeedback));
router.get('/getfeedbackbydept',authMiddlewareAdmin, asyncHandler(getfeedbackbydepartment));




module.exports = router;
