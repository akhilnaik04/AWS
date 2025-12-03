const mongoose=require("mongoose");
const bookschema=new mongoose.Schema(
    {
    title:{
        type:String,
        required:[true,"book title is required"],
        trim:true,
        maxLength:[100,"book cannot exceed the more than 100 characters"]
    },
    author:{
        type:String,
        required:[true,"author name is required"],
        trime:true,
        maxLength:[100,"cannot exceed mre thn 100 chrcts"]
    },
    year:{
        type:Number,
        required:[true,"year is required"],
        min:[100,"cant exceed more than 100 numbers"],
        max:[new Date().getFullYear(),"year cannt be future"]
    },
    image:{
        type:String,
        default:"default.jpg"
    },
    price:{
        type:Number,
        required:true
    },
    createdAt:{type : Date,default:Date.now
    }
});
module.exports = mongoose.model("Book", bookschema);
