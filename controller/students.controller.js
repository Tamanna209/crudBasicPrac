const studentModel = require("../model/students");

//create student
const createStudent=async(req, res)=>{

    try{
        const {name, email, studentClass}=req.body;

        if(!email || !name || !studentClass){
            return res.status(400).json({
                stutus:0,
                message:'All fields are required'
            })

        }

        const student=new studentModel({
            name:name,
            email:email,
            studentClass:studentClass

        })
        await student.save();

        return res.status(201).json({
            status:1,
            message:'Student created successfully',
            student
        })

    }catch(e){
        return res.json(e, "error")
    }

}



//get All student
const getStudents=async(req, res)=>{
    try{
    const students=await studentModel.find();
    if(!students){
        return res.status(400).json({
            status:0,
            message:'Students not fetched successfully'
        })
    }
    console.log('all students', students);
    
    res.status(200).json({
        status:1,
        message:'Fetched all the students successfully',
        students
    })
    }catch(e){
        return res.status(400).json({
            status:0,
            message:`Something went wrong ${e}`
        })
    }
  
}

//fetch a student by unique email
const getStudent=async(req, res)=>{
    try{
         const {email}=req.body;
         if(!email){
            return res.status(400).json({
                status:0,
                message:'Please enter an email'
            })
         }
         const student=await studentModel.find({email:email})
         if(!student){
              return res.status(0).json({
                status:0,
                message:'Student not found with this email'
              })
         }

         return res.status(200).json({
            status:1,
            message:'Student found !',
            student
         })

    }catch(e){
        return res.status(500).json({
            sttus:0,
            message:`Something went wrong ${e}`
        })
    }
}


module.exports={createStudent, getStudents, getStudent}