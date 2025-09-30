const express = require("express")
const router = express.Router()
let {createOrder,getUserOrders, getOrderById, updateOrderStatus } = require("../controllers/orderController")

router.post('/add', createOrder)


module.exports = router