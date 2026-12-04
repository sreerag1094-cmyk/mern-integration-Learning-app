const userDb = require("../Models/userModel")
const { createToken } = require("../Utilities/generateToken")
const { hashPassword, comparedPassword } = require("../Utilities/passwordUtilities")



const register = async (req, res) => {
    try {
        const { name, email, phone, password, confirmpassword } = req.body
        //checking all data are got it
        if (!name || !email || !phone || !password || !confirmpassword) {
            return res.status(400).json({ error: "All Fields Are Required" })
        }
        //checking passwords are same
        if (password !== confirmpassword) {
            return res.status(400).json({ error: "Passwords does not match" })
        }
        //email already exists
        const userExist = await userDb.findOne({ email })

        if (userExist) {
            return res.status(400).json({ error: "Email already exist" })
        }

        //hashed password
        const hashedPassword = await hashPassword(password)

        //to add in database
        const newUser = new userDb({ name, email, phone, password: hashedPassword })
        const saved = await newUser.save()
        if (saved) {
            //cookies token generation
            const token = createToken(saved._id)
            res.cookie("token", token)
            // console.log(token,"token");

            return res.status(200).json({ message: "user created" })
        }


    } catch (error) {
        console.log(error)
        res.status(error.status || 500).json({
            error: error.message || "Internal Server Error"
        })

    }
}


//user login

const login = async (req, res) => {
    try {
        const { email, password } = req.body

        //check email,password given
        if (!email || !password) {
            return res.status(400).json({
                error: "all fields are required"
            })
        }
        //check email already exist or not
        const userExist = await userDb.findOne({ email })
        if (!userExist) {
            return res.status(400).json({
                error: "user not found"
            })
        }

        //check password are same if user exists
        const passwordMatch = await comparedPassword(password, userExist.password)
        console.log(passwordMatch);
        if (!passwordMatch) {
            return res.status(400).json({
                error: "password does not match"
            })

        }
        //cookies token generation
        const token = createToken(userExist._id)
        res.cookie("token", token)

        //is all okay 
        return res.status(200).json({ message: "user login sucessful", userExist })


    } catch (error) {
        console.log(error)
        res.status(error.status || 500).json({
            error: error.message || "Internal Server Error"
        })

    }

}



module.exports = { register, login }