const adminRouter = require('./adminRoutes')
const courseRouter = require('./courseRoutes')
const userRouter = require('./userRoutes')

const v1Router = require("express").Router()

//user
v1Router.use("/user",userRouter)
//admin
v1Router.use("/admin",adminRouter)
v1Router.use("/course",courseRouter)


module.exports = v1Router