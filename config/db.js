const mongoose=require("mongoose");
const mongourl=process.env.MONGODB_URL;


const dbConnection=async()=>{
    console.log('mogodb url in config', mongourl);
    await mongoose.connect(mongourl)
    console.log('Connected to Database successfuly');
    

}

module.exports=dbConnection;