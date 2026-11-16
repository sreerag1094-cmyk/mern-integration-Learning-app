const userDb=require("../Models/userModel")


const register = async (req,res)=>{
    try {
        const {name,email,phone,password,confirmpassword}=req.body
        //checking all data are got it
        if (!name || !email || !phone || !password || !confirmpassword ) {
            return res.status(400).json({error:"All Fields Are Required"})
        }
        //checking passwords are same
        if(password !== confirmpassword ){
             return res.status(400).json({error:"Passwords does not match"})
        }
        //email already exists
        const userExist= await userDb.findOne({email})

        if (userExist){
         return res.status(400).json({error:"Email already exist"})   
        }

        //to add in database

        const newUser= new userDb({
            name,email,phone,password
        }) 
        const saved = await newUser.save()
        if(save){
            return res.status(200).json({message:"user created"})
        }


    } catch (error) {
     console.log(error)
     res.status(error.status || 500).json({
        error:error.message || "Internal Server Error"
     })
        
    }
}



module.exports = { register }