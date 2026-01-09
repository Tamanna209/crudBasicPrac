const mongoose=require("mongoose");

const resultSchema=new mongoose.Schema({
    studentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Students',
        required:[true, 'Student id is required']
    }, 
    marks:{
        type:Number,
        required:[true, 'Student marks are required']
    },
    grade:{
        type:String,
        required:[true, 'Student grade is required']
    }
})
const ResultModel=mongoose.model('Results',resultSchema)
module.exports=ResultModel;