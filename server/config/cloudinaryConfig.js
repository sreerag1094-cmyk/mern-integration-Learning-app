//require cloudinary 
const cloudinary = require('cloudinary').v2

//configuration cloudinary
cloudinary.config({
    cloud_name: "rbhfhfxw",
    api_key: "487217867576795",
    api_secret: "79NxHus2c0P6H2KMAFJbVJxW-i0"
})

module.exports = cloudinary