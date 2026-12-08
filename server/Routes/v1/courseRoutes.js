const { create } = require('../../Controllers/courseController')
const upload = require('../../middlewares/multer')

const courseRouter = require('express').Router()


courseRouter.post("/create",upload.single("image"),create)


module.exports = courseRouter