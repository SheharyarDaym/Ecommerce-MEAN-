let mongoose = require("mongoose")


let cartSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    items : [
        {
            product : { type : mongoose.Schema.Types.ObjectId, ref : 'Product'},
            quantity : { type : Number, default : 1 }
        }
    ],
    totalPrice : {
        type : Number,
        default : 0
    },
    createdAt : { 
        type : Date, 
        default : Date.now 
    }
})

let cartModel = mongoose.model('Cart', cartSchema)
module.exports = cartModel