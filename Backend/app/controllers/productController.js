let mongoose = require("mongoose")
let productModel = require("../models/productModel")

let addToProduct = async(req,res) => {
    let {name, description, price, rating, images, category} = req.body
    if (!name || !description || !price) {
        return res.status(400).json({ error: "Name, description, and price are required." })
    }
    // if(req.user.role !== 'admin'){
    //     return res.status(300).send("You are not authorized to add products")
    // }
    let insert = new productModel({
        name, description, price, rating, images, category
    })
    insert.save().then(()=>{
        return res.status(200).json({Successfull : "Product is inserted successfully"})
    }).catch((err)=>{
        return res.status(400).json({error : "Product is not inserted"})
    })
}


let showProducts = async(req, res) => {
    try{
        let products = await productModel.find()
        if (products.length === 0) {
            return res.status(404).json({ message: "No products found" })
        }
        return res.status(200).json(products)
    }
    catch{
        return res.status(500).json({ error: "Error fetching products", details: err.message })
    }
}


let searchProduct = async(req,res) => {
    let {name} = req.body
    try{
        let find = await productModel.find({name : { $regex: name, $options: "i" }})
        if (find.length === 0) {
            return res.status(404).json({ error: "Product not found" });
        }
        return res.status(200).json({Found : find})
    }
    catch{
        return res.status(500).send("ERROR in fetching product")
    }
}


module.exports = {addToProduct, showProducts, searchProduct}