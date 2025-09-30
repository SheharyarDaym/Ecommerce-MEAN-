let mongoose = require("mongoose")

let reviewSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    },
    review : {
        type : String
    },
    rating : {
        type: Number, 
        required: true, 
        min: 1, 
        max: 5 
    }
})

let reviewModel = mongoose.model('Review', reviewSchema)
module.exports = reviewModel