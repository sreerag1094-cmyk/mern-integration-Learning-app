const { create,listcourses, courseDetails, updateCourse, deleteCourse } = require('../../Controllers/courseController')
const authAdmin = require('../../middlewares/authAdmin')
const upload = require('../../middlewares/multer')

const courseRouter = require('express').Router()

//create course
courseRouter.post("/create",authAdmin,upload.single("image"),create)
//list all courses
courseRouter.get("/listcourses",listcourses)
//list a specific course
courseRouter.get("/courseDetails/:courseId",courseDetails)
//update a course
courseRouter.put("/update/:courseId",authAdmin,upload.single("image"),updateCourse)
//delete a course
courseRouter.delete("/delete/:courseId",authAdmin,deleteCourse)

module.exports = courseRouter