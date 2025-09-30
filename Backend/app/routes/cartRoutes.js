let {addToCart, removeFromCart, showCart, clearCart} = require("../controllers/cartController")
const express = require("express")
const router = express.Router()

router.post('/add', addToCart)
router.post('/remove', removeFromCart)
router.get('/show', showCart)
router.delete('/clear', clearCart)

module.exports = router