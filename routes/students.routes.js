const express=require("express");
const { getStudent, getStudents, createStudent } = require("../controller/students.controller");
const studentRouter=express.Router();

studentRouter.get('/student' ,getStudent );
studentRouter.get('/students',getStudents );
studentRouter.post('/student', createStudent);

module.exports=studentRouter;