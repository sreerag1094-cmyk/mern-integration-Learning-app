const adminRouter = require('./adminRoutes')
const userRouter = require('./userRoutes')

const v1Router = require("express").Router()

//user
v1Router.use("/user",userRouter)
//admin
v1Router.use("/admin",adminRouter)


module.exports = v1Router