// const userModel = require("../models/userModel")
// const productModel = require("../models/productModel")
// const cartModel = require("../models/cartModel")


// // let addToCart = async(req,res) => {
// //     let {user,items,totalPrice} = req.body
// //     if(!user || !items){
// //         return res.status(400).send("User and items are required")
// //     }
// //     let insert = new cartModel({
// //         user, items, totalPrice
// //     })
// //     insert.save().then(()=>{
// //         return res.status(200).send("Items added to cart")
// //     }).catch((err)=>{
// //         return res.status(400).send("Error from backend")
// //     })
// // }
// let addToCart = async (req, res) => {
//   try {
//     const { user, items, totalPrice } = req.body;

//     if (!user || !items || !Array.isArray(items) || items.length === 0) {
//       return res.status(400).send("User and items are required");
//     }

//     // Find existing cart for the user
//     let cart = await cartModel.findOne({ user });

//     if (cart) {
//       // Merge items (increment quantity if product already exists)
//       items.forEach((newItem) => {
//         const existingItem = cart.items.find(
//           (item) => item.product.toString() === newItem.product
//         );
//         if (existingItem) {
//           existingItem.quantity += newItem.quantity;
//         } else {
//           cart.items.push(newItem);
//         }
//       });

//       // Update total price
//       cart.totalPrice += totalPrice;

//       await cart.save();
//       return res.status(200).send("Cart updated successfully");
//     } else {
//       // Create new cart
//       const newCart = new cartModel({
//         user,
//         items,
//         totalPrice,
//       });
//       await newCart.save();
//       return res.status(200).send("New cart created successfully");
//     }
//   } catch (err) {
//     console.error("Cart Error:", err);
//     return res.status(500).send("Error from backend");
//   }
// };

// // let addToCart = async (req, res) => {
// //   try {
// //     const { user, items, totalPrice } = req.body;
// //     if (!user || !items) {
// //       return res.status(400).send("User and items are required");
// //     }
// //     const cart = new cartModel({ user, items, totalPrice });
// //     await cart.save();
// //     return res.status(200).send("Items added to cart");
// //   } catch (err) {
// //     return res.status(400).send(err);
// //   }
// // };


// let removeFromCart = async (req, res) => {
//     let {userID, itemsID} = req.body;

//     if(!userID || !itemsID){
//         return res.status(400).json({ error: "userID and itemsID are required" });
//     }

//     try {
//         let cart = await cartModel.findOne({ user: userID });
//         if(!cart){
//             return res.status(404).json({ error: "Cart not found for this user" });
//         }

//         let initialLength = cart.items.length;
//         cart.items = cart.items.filter(item => item.product.toString() !== itemsID);

//         if(cart.items.length === initialLength){
//             return res.status(404).json({ error: "Item not found in cart" });
//         }

//         await cart.save();

//         return res.status(200).json({ success: "Item removed from cart", cart });
//     } 
//     catch(err){
//         return res.status(500).json({ error: "Error removing item from cart", details: err.message });
//     }
// }


// let showCart = async(req, res) => {
//     try{
//         let cart = await cartModel.find()
//         if (cart.length === 0) {
//             return res.status(404).json({ message: "No item found" })
//         }
//         return res.status(200).json(cart)
//     }
//     catch{
//         return res.status(500).json({ error: "Error fetching items in cart", details: err.message })
//     }
// }


// module.exports = {addToCart, removeFromCart, showCart}















// const userModel = require("../models/userModel");
// const productModel = require("../models/productModel");
// const cartModel = require("../models/cartModel");

// // -------------------------
// // ADD OR UPDATE CART
// // -------------------------
// let addToCart = async (req, res) => {
//   try {
//     const { user, items, totalPrice } = req.body;

//     if (!user || !items || !Array.isArray(items) || items.length === 0) {
//       return res.status(400).send("User and items are required");
//     }

//     let cart = await cartModel.findOne({ user });

//     if (cart) {
//       // Merge items
//       items.forEach((newItem) => {
//         const existingItem = cart.items.find(
//           (item) => item.product.toString() === newItem.product
//         );
//         if (existingItem) {
//           existingItem.quantity = newItem.quantity;
//         } else {
//           cart.items.push(newItem);
//         }
//       });
//       cart.totalPrice = totalPrice;
//       await cart.save();
//       return res.status(200).json({ success: "Cart updated successfully", cart });
//     } else {
//       const newCart = new cartModel({
//         user,
//         items,
//         totalPrice,
//       });
//       await newCart.save();
//       return res.status(200).json({ success: "New cart created successfully", cart: newCart });
//     }
//   } catch (err) {
//     console.error("Cart Error:", err);
//     return res.status(500).send("Error from backend");
//   }
// };

// // -------------------------
// // REMOVE FROM CART
// // -------------------------
// let removeFromCart = async (req, res) => {
//   try {
//     let { userID, user, itemsID, productId } = req.body;
//     userID = userID || user;
//     itemsID = itemsID || productId;

//     if (!userID || !itemsID) {
//       return res.status(400).json({ error: "userID and itemsID are required" });
//     }

//     let cart = await cartModel.findOne({ user: userID });
//     if (!cart) {
//       return res.status(404).json({ error: "Cart not found for this user" });
//     }

//     const initialLength = cart.items.length;
//     cart.items = cart.items.filter((item) => item.product.toString() !== itemsID);

//     if (cart.items.length === initialLength) {
//       return res.status(404).json({ error: "Item not found in cart" });
//     }

//     cart.totalPrice = cart.items.reduce(
//       (sum, item) => sum + item.quantity * (item.product.price || 0),
//       0
//     );

//     await cart.save();

//     return res.status(200).json({ success: "Item removed from cart", cart });
//   } catch (err) {
//     console.error("Remove Error:", err);
//     return res.status(500).json({ error: "Error removing item from cart", details: err.message });
//   }
// };

// // -------------------------
// // SHOW CART FOR LOGGED-IN USER
// // -------------------------
// let showCart = async (req, res) => {
//   try {
//     const userID = req.query.userID;
//     if (!userID) {
//       return res.status(400).json({ error: "userID query param is required" });
//     }

//     const cart = await cartModel.findOne({ user: userID }).populate("items.product");

//     if (!cart) {
//       return res.status(404).json({ message: "No items found in cart" });
//     }

//     return res.status(200).json(cart);
//   } catch (err) {
//     console.error("Show Cart Error:", err);
//     return res.status(500).json({ error: "Error fetching items in cart", details: err.message });
//   }
// };


// let clearCart = async (req, res) => {
//   try {
//     const { userID, user } = req.body;
//     const id = userID || user;

//     if (!id) {
//       return res.status(400).json({ error: "userID is required" });
//     }

//     let cart = await cartModel.findOne({ user: id });

//     if (!cart) {
//       return res.status(404).json({ error: "Cart not found for this user" });
//     }

//     cart.items = [];
//     cart.totalPrice = 0;

//     await cart.save();

//     return res.status(200).json({ success: "Cart cleared successfully", cart });
//   } catch (err) {
//     console.error("Clear Cart Error:", err);
//     return res.status(500).json({ error: "Error clearing cart", details: err.message });
//   }
// };

// module.exports = { addToCart, removeFromCart, showCart, clearCart };
const userModel = require("../models/userModel");
const productModel = require("../models/productModel");
const cartModel = require("../models/cartModel");

// -------------------------
// ADD OR UPDATE CART
// -------------------------
let addToCart = async (req, res) => {
  try {
    const { user, items, totalPrice } = req.body;

    if (!user || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).send("User and items are required");
    }

    let cart = await cartModel.findOne({ user });

    if (cart) {
      // Merge items safely
      items.forEach((newItem) => {
        const existingItem = cart.items.find((item) => {
          if (!item.product) return false;
          return String(item.product) === String(newItem.product);
        });

        if (existingItem) {
          existingItem.quantity = newItem.quantity;
        } else {
          cart.items.push(newItem);
        }
      });

      cart.totalPrice = totalPrice;
      await cart.save();

      // repopulate with product details
      await cart.populate("items.product", "name price image");

      return res.status(200).json({ success: "Cart updated successfully", cart });
    } else {
      const newCart = new cartModel({
        user,
        items,
        totalPrice,
      });
      await newCart.save();

      await newCart.populate("items.product", "name price image");

      return res.status(200).json({ success: "New cart created successfully", cart: newCart });
    }
  } catch (err) {
    console.error("Cart Error:", err);
    return res.status(500).send("Error from backend");
  }
};

// -------------------------
// REMOVE FROM CART
// -------------------------
let removeFromCart = async (req, res) => {
  try {
    let { userID, user, itemsID, productId } = req.body;
    userID = userID || user;
    itemsID = itemsID || productId;

    if (!userID || !itemsID) {
      return res.status(400).json({ error: "userID and itemsID are required" });
    }

    let cart = await cartModel
      .findOne({ user: userID })
      .populate("items.product", "name price image");

    if (!cart) {
      return res.status(404).json({ error: "Cart not found for this user" });
    }

    const initialLength = cart.items.length;

    cart.items = cart.items.filter((item) => {
      if (!item.product) return true; // keep item if product missing
      return String(item.product._id || item.product) !== String(itemsID);
    });

    if (cart.items.length === initialLength) {
      return res.status(404).json({ error: "Item not found in cart" });
    }

    cart.totalPrice = cart.items.reduce((sum, item) => {
      const price = item.product?.price || 0;
      return sum + item.quantity * price;
    }, 0);

    await cart.save();
    await cart.populate("items.product", "name price image");

    return res.status(200).json({ success: "Item removed from cart", cart });
  } catch (err) {
    console.error("Remove Error:", err);
    return res.status(500).json({ error: "Error removing item from cart", details: err.message });
  }
};

// -------------------------
// SHOW CART FOR LOGGED-IN USER
// -------------------------
let showCart = async (req, res) => {
  try {
    const userID = req.query.userID;
    if (!userID) {
      return res.status(400).json({ error: "userID query param is required" });
    }

    const cart = await cartModel
      .findOne({ user: userID })
      .populate("items.product", "name price image");

    if (!cart) {
      return res.status(404).json({ message: "No items found in cart" });
    }

    return res.status(200).json(cart);
  } catch (err) {
    console.error("Show Cart Error:", err);
    return res.status(500).json({ error: "Error fetching items in cart", details: err.message });
  }
};

// -------------------------
// CLEAR CART
// -------------------------
let clearCart = async (req, res) => {
  try {
    const { userID, user } = req.body;
    const id = userID || user;

    if (!id) {
      return res.status(400).json({ error: "userID is required" });
    }

    let cart = await cartModel.findOne({ user: id });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found for this user" });
    }

    cart.items = [];
    cart.totalPrice = 0;

    await cart.save();

    return res.status(200).json({ success: "Cart cleared successfully", cart });
  } catch (err) {
    console.error("Clear Cart Error:", err);
    return res.status(500).json({ error: "Error clearing cart", details: err.message });
  }
};

module.exports = { addToCart, removeFromCart, showCart, clearCart };
