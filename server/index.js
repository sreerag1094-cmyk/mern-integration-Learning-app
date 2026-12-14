//import installed 
const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const dns = require('dns');
const apiRouter = require("./Routes");
const cookieparser = require("cookie-parser")
require('dotenv').config()


// Use Google Public DNS to prevent querySrv ECONNREFUSED issues on Windows/ISPs
dns.setServers(['8.8.8.8', '8.8.4.4']);

const app=express()
//middlewares
app.use(express.json())
app.use(cookieparser())

//to connect database

// mongoose.connect('mongodb+srv://sreeraggr007_db_user:BqpGQ5MCQ9LDIWhO@projects.bs70egd.mongodb.net')

mongoose.connect(process.env.MONGO_URL).then((res)=>{
    console.log("Db connection sucessfull");
}).catch((err)=>{
    console.log(err);
    
})

app.use("/api",apiRouter)


//to set port
// app.listen(4000,()=>{
//     console.log('server starts on port 4000');
// })
//USING DOTENV
app.listen(process.env.PORT,()=>{
    console.log(`server starts on port ${process.env.PORT}`);
})


//mongodb://localhost:27017/learning_app