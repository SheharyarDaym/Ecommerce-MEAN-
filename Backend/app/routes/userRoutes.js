const express = require("express")
const router = express.Router()
let {signup, login, adminLogin, adminCreate} = require("../controllers/userController")
const {authMiddleware, adminMiddleware} = require("../middleware/auth")

// User Routes
router.post("/signup", signup)
router.post("/login", login)

// Admin routes
router.post("/admin/login", adminLogin);
router.post("/admin/create", authMiddleware, adminMiddleware, adminCreate);

module.exports = router