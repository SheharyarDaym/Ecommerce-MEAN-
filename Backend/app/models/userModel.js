let mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    role : {
        type : String,
        enum : ['customer', 'admin'],
        default : 'customer'
    },
    wishlist : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Product'
    }],
    orders : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Order'
    }],
    createdAt : { 
        type: Date, 
        default: Date.now 
    }
})


let userModel = mongoose.model('User',userSchema)
module.exports = userModel