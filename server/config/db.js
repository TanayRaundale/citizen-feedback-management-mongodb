const monngoose = require('mongoose');
const asyncHandler = require('express-async-handler');
const dbconnect =  asyncHandler(async () => {
    await monngoose.connect('mongodb://localhost:27017/feedbackdb')
    .then(() => console.log('MongoDB connected'))
   
}
);
module.exports = dbconnect;