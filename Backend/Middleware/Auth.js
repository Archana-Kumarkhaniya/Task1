const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization

    if (!token) {
        return res.json({ message: "No token, access denied!" })
    }

    try {
        const decoded = jwt.verify(token, "user466")
        req.userId = decoded.id   
        next()
    } catch (err) {
        return res.json({ message: "Invalid token!" })
    }
}

module.exports = authMiddleware