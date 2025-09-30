const jwt = require("jsonwebtoken")
const { jwtSecret } = require("../../config")

const authMiddleware = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "")
  if(!token) return res.status(401).json({error: "No token, access denied"})
  try{
    const decoded = jwt.verify(token, jwtSecret)
    req.user = decoded
    next()
  } 
  catch(err){
    return res.status(401).json({error: "Invalid token"})
  }
};


const adminMiddleware = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" })
  }
  next()
};

module.exports = {authMiddleware, adminMiddleware}
