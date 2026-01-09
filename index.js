require("dotenv").config();

const express=require("express");
const server=express();
const dbConnection=require("./config/db");
const studentRouter = require("./routes/students.routes");
const resultRouter = require("./routes/results.routes");

const PORT=process.env.PORT;
console.log("Port is ", PORT);

server.use(express.json());

//student route
server.use('/api/abvgiet/stu', studentRouter);
//result route
server.use('/api/abvgiet/res', resultRouter);

server.listen(PORT, async()=>{
    await dbConnection();
    console.log(`Server started and listening at http://localhost:${PORT}`);
    
})

