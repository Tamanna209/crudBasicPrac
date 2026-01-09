const express=require("express");
const { getAllResult, getResultOfAStudent, createResult } = require("../controller/result.controller");
const resultRouter=express.Router();

resultRouter.get('/results',getAllResult );
resultRouter.get('/result', getResultOfAStudent);
resultRouter.post('/result',createResult);

module.exports=resultRouter;