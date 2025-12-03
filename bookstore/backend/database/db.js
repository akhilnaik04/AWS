const mongoose=require('mongoose');
const connectToDB=async()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/book1")
        console.log("mongo db connected successfully")
    }
    catch(err){
        console.error("failed to connect mongodb",error)
        process.exit(1);
        }
};
module.exports=connectToDB;
