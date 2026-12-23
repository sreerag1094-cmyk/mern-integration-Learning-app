//jwt verification
const jwt = require("jsonwebtoken")

const authAdmin = (req, res, next) => {
    try {
        //here check token in cookies are valid
        //get token from cookies
        const { Admin_token } = req.cookies;
        // token = "hvkgligdttdf"
        console.log(Admin_token)
        if (!Admin_token) {
            return res.status(401).json({ error: 'jwt not found' })
        }

        //to verify token
        const verifiedToken = jwt.verify(Admin_token, process.env.JWT_SECRETE)
        if (!verifiedToken) {
            return res.status(401).json({ error: "Admin not authorized" })
        }
        //check verifiedtoken role is admin or user
        if (verifiedToken.role !== "admin") {
            return res.status(401).json({ error: "Acess Denied" })
        }
        //is all okay
        req.admin = verifiedToken.id
        next()

    } catch (error) {
        res.status(error.status || 401).json({
            error: error.message || "admin authorization failed"
        })
    }
}

module.exports = authAdmin