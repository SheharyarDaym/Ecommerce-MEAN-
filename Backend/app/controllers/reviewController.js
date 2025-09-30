let reviewModel = require("../models/reviewModel")
let userModel = require("../models/userModel")
let mongoose = require("mongoose")

let addReview = async (req,res) => {
    let {user, review, rating} = req.body
    let find = await userModel.findById(user)
    if(!find){
      return res.status(404).send("User not found");
    }
    let insert = new reviewModel({
        user, review, rating
    })
    insert.save().then(()=>{
        return res.status(200).json({message : "Review is added successfully", name : find.name})
    }).catch((err)=>{
        return res.status(400).json({error : "Review is not added"})
    })
}

module.exports = {addReview}