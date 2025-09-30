let mongoose = require("mongoose")

let productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    description : {
        type : String
    },
    price : {
        type : Number,
        required : true
    },
    rating : {
        type : Number,
        default : 0,
        min: 1, 
        max: 5 
    },
    images : {
        type : [String]
    },
    category : {
        type : String,
        enum : ['Electronics', 'Fashion', 'Appliances', 'Automotive', 'Sports'],
        default : 'Electronics'
    },
})

let productModel = mongoose.model('Product', productSchema)
module.exports = productModel