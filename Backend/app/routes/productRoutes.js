let {addToProduct, showProducts, searchProduct} = require("../controllers/productController")
// const {authMiddleware, adminMiddleware} = require("../middleware/auth")
const express = require("express")
const router = express.Router()

// Only admin can add products
// router.post('/add', authMiddleware, adminMiddleware, addToProduct)
router.post('/add', addToProduct)

router.get('/show', showProducts)
router.get('/search', searchProduct)

module.exports = router