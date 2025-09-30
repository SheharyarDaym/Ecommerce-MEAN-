let express = require("express")
let mongoose = require("mongoose")
let cors = require("cors")
let app = express()
require("dotenv").config()
app.use(express.json())
app.use(cors())

// Import routes here
let userRouter = require("./app/routes/userRoutes")
let reviewRouter = require("./app/routes/reviewRoutes")
let productRouter = require("./app/routes/productRoutes")
let orderRouter = require("./app/routes/orderRoutes")
let cartRouter = require("./app/routes/cartRoutes")


app.use('/user', userRouter)
app.use('/review', reviewRouter)
app.use('/product', productRouter)
app.use('/orders', orderRouter)
app.use('/cart', cartRouter)







mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Database is connected")
    app.listen(process.env.PORT)
}).catch((e)=>{
    console.log(e)
})



