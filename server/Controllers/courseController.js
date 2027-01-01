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
            title, description, duration, price, image: cloudinaryRes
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

const listcourses = async (req, res) => {
    try {
        const courseList = await courseDb.find();
        //return courselist to display it
        res.status(200).json(courseList)
    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })

    }
}

//list a specific course
const courseDetails = async (req, res) => {
    try {
        //course id
        const { courseId } = req.params;

        const courseDetails = await courseDb.findById({ _id: courseId })
        if (!courseDetails) {
            return res.status(400).json({ error: "Course Not Found" })
        }

        return res.status(200).json(courseDetails)
    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}

//update a course
const updateCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { title, description, duration, price } = req.body
        let imageUrl;

        //check id has course
        let iscourseExist = await courseDb.findById(courseId)
        if (!iscourseExist) {
            return res.status(400).json({ error: "Course Not Found" })
        }
        if (req.file) {
            const cloudinaryRes = await uploadToCloudinary(req.file.path)
            imageUrl = cloudinaryRes
        }

        //to update
        const UpdatedCourse = await courseDb.findByIdAndUpdate(courseId, { title, description, duration, price, image: imageUrl }, { new: true })

        res.status(200).json({ message: 'course updated', UpdatedCourse })

    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}

//delete
const deleteCourse = async (req,res) => {
    try {
        const { courseId } = req.params
        const deleteCourse = await courseDb.findByIdAndDelete(courseId)
        if (!deleteCourse) {
            return res.status(400).json({error:"Course Not Found"})
        }
        res.status(200).json({message:"course Deleted"})


    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    
    }
}


module.exports = {
    create,
    listcourses,
    courseDetails,
    updateCourse,
    deleteCourse
}