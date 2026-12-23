const { create } = require('../../Controllers/courseController')
const authAdmin = require('../../middlewares/authAdmin')
const upload = require('../../middlewares/multer')

const courseRouter = require('express').Router()


courseRouter.post("/create",authAdmin,upload.single("image"),create)


module.exports = courseRouter