const bcrypt = require("bcrypt")

//creating a function
const hashPassword = async (password) => {
    
    const salt = await bcrypt.genSalt()
    const hashedPassword =  bcrypt.hash(password,salt)
    return hashedPassword;
}

const comparedPassword =async (password,hashedPassword)=>{
    const passwordMatch = await bcrypt.compare(password,hashedPassword)
    return passwordMatch;
}


module.exports = {hashPassword,comparedPassword}