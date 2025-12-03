const express=require("express");
const path=require("path");
const dotenv=require("dotenv");
const connectDB=require("./database/db");
const bookroutes=require("./router/router");
dotenv.config();
const app=express();
connectDB();
app.use(express.json());
app.use(express.static(path.join(__dirname,"../frontend")));
app.use("./uploads",express.static(path.join(__dirname,"../uploads")));
app.use("/api/books",bookroutes);

app.get("/",(req,res) => {
    res.sendFile(path.join(__dirname,"../frontend","index.html"));
});
const PORT=process.env.PORT||4001;
app.listen(PORT,()=>console.log(`Server running on http://localhost:${PORT}`));




//reminder write controller program and  dowloaing the packages