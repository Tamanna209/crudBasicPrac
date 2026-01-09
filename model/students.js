const mongoose=require("mongoose");

const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true, 'Name is required'],
        minLength:[2, 'Name must have atleast 2 characters'],

    },
    email:{
        type:String, 
        unique:[true, 'Email must be unieque. Use different mail'],
        required:true
    },
    studentClass:{
        type:String,
         required:true,
        
    }
})
const studentModel=mongoose.model('Students', studentSchema);
module.exports=studentModel;