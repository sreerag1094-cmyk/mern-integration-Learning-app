//cloudinaryconfig from config
const cloudinary = require("../config/cloudinaryConfig")

//function
const uploadToCloudinary = (filePath)=>{
    return new Promise((resolve,reject)=>{
        //uploading to cloudinary
        cloudinary.uploader.upload(
            filePath,
            { folder: 'products' },
            (error, result)=>{
                if (error) return reject(error)
                    resolve(result.secure_url)
            }
        )
    })
}
//export 
module.exports = uploadToCloudinary