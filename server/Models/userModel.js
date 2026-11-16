const mongoose=require('mongoose')

//creating userschema

const userSchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    phone:{type:Number,required:true},
    password:{type:String,required:true}
},{timestamp:true})

module.exports=new mongoose.model('users',userSchema)