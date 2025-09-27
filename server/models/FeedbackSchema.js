const mongoose  =  require ('mongoose');
const FeedbackSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
    },
    department:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['Pending','Resolved','Rejected'],
        default:'Pending'
    },
 images: [{ type: String }], // array of image paths

    location:{
        
            latitude:
            {
                type:Number,
                required:true
            },
            longitude:
            {
                type:Number,
                required:true
            },
            
        },
    date:{
        type:Date,
        default:Date.now
    },
})


const Feedback = mongoose.model('Feedback',FeedbackSchema);

module.exports = Feedback;