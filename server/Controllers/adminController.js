const adminDb = require("../Models/adminModel");
const { createToken } = require("../Utilities/generateToken");
const { hashPassword, comparedPassword } = require("../Utilities/passwordUtilities")

const register = async(req,res)=>{
    try {
        const {email,password} = req.body
        console.log(req.body,'body');
        
        if(!email || !password){
            return res.status(400).json({error:"All Fields Are Required"})
        }
        // checking already exists
        const alreadyExist = await adminDb.findOne({email})
        if(alreadyExist){
            return res.status(400).json({error:"Email already exist"})
        }

        //password hashing
         const hashedPassword = await hashPassword(password)
        
        //creating new admin
        const newAdmin = new adminDb({
            email,password:hashedPassword
        })
        const saved = await newAdmin.save()
        if(saved){
            return res.status(200).json({
                message:"Admin Created",saved
            })
        }
    } catch (error) {
        console.log(error)
        res.status(error.status || 500).json({error:error.message || "Internal Server error"})
        
    }
}

const login = async(req,res)=>{
  try {
         const { email, password } = req.body
 
         //check email,password given
         if (!email || !password) {
             return res.status(400).json({
                 error: "all fields are required"
             })
         }
         //check email already exist or not
         const adminExist = await adminDb.findOne({ email })
         if (!adminExist) {
             return res.status(400).json({
                 error: "admin not found"
             })
         }
 
         //check password are same if user exists
         const passwordMatch = await comparedPassword(password, adminExist.password)
         console.log(passwordMatch);
         if (!passwordMatch) {
             return res.status(400).json({
                 error: "password does not match"
             })
 
         }
         //cookies, create token generation
         const token = createToken(adminExist._id,"admin")
         res.cookie("token", token)
 
         //is all okay 
         return res.status(200).json({ message: "Admin login sucessful",adminExist})
 
 
     } catch (error) {
         console.log(error)
         res.status(error.status || 500).json({
             error: error.message || "Internal Server Error"
         })
 
     }
 
}

//cookies delete after logout
const logout = async(req,res)=>{
    try {
        res.clearCookie("token")
        res.status(200).json({
            message:"Logout Sucessful"
        })
    } catch (error) {
        console.log(error)
         res.status(error.status || 500).json({
             error: error.message || "Internal Server Error"
         })
    }
}


module.exports={register , login , logout}