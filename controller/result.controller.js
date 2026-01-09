const ResultModel = require("../model/results");

const createResult=async(req, res)=>{
    try{
        
        const {studentId, marks, grade}=req.body;
        if(!studentId || marks==undefined || !grade){
          return res.status(400).json({
            status:0,
            message:'All fields are required'
          })   
        }

        const result=new ResultModel({
            studentId:studentId,
            marks:marks, 
            grade:grade
        })
        await result.save();

        return res.status(201).json({
            status:1, 
            message:'Result created successfully',
            result
        })
    }catch(err){
        return res.status(500).json({
            status:0,
            message:`Something went wrnog ${err}`
        })
    }
}

//get all result
const getAllResult=async(req, res)=>{
    try{
        const results=await ResultModel.find();
        if(!results){
            return res.status(400).json({
                status:0,
                message:'Students not fetched'
            })
        }
        return res.status(200).json({
            status:1,
            message:'All result fetched',
            results
        })
    }catch(err){
        return res.status(500).json({
            status:0,
            message:`Something went wrong ${err}`
        })
    }
}



//get a student result by his/her id

const getResultOfAStudent=async(req, res)=>{
    const {studentId}=req.body;

    const studentResult=await ResultModel.findOne({studentId:studentId}).populate("studentId");

    if(!studentResult){
        return res.status(400).json({
            status:0,
            message:'Student result not found'
        })
    }
    return res.status(200).json({
        status:0,
        message:'Student result fetched',
        studentResult
    })
}


module.exports={createResult, getAllResult, getResultOfAStudent};