const { image } = require("../config/cloudinaryConfig")
const courseDb = require("../Models/courseModel")
const uploadToCloudinary = require("../Utilities/imageUpload")

const create = async (req, res) => {
    try {

        const { title, description, duration, price } = req.body
        if (!title || !description || !duration || !price) {
            return res.status(400).json({ error: "All Fields Are Required" })
        }
        //image
        if (!req.file) {
            return res.status(400).json({
                error: "image not found"
            })
        }

        // image upload by cloudinary
        const cloudinaryRes = await uploadToCloudinary(req.file.path)
        console.log(cloudinaryRes, "image uploaded by cloudinary");

        //image upload by multer
        //  console.log(req.file, "image uploaded by multer");

        //new schema
        const newCourse = new courseDb({
            title, description, duration, price, image:cloudinaryRes
        })
        //saving new course
        let savedCourse = await newCourse.save()
        if (savedCourse) {
            return res.status(200).json({ message: "Course Added", savedCourse })
        }



    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal Server Error" })

    }
}

module.exports = {
    create
}