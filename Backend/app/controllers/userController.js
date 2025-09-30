let mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const User = require("../models/userModel")
const jwt = require("jsonwebtoken")
const { jwtSecret, jwtExpire } = require("../../config")


const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    jwtSecret,
    { expiresIn: jwtExpire }
  )
}


let signup = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    let find = await User.findOne({ email });
    if (find) {
      return res.status(400).json({ message: "Email already exists. Please try another email" });
    }

    let hashedPassword = await bcrypt.hash(password, 10);
    let insert = new User({
      name,
      email,
      password: hashedPassword
    });

    await insert.save();
    const token = generateToken(insert);

    return res.status(200).json({
      message: "SignUp Successfully",
      token: token,
      user: {
        id: insert._id,
        name: insert.name,
        email: insert.email
      }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Error! User not created" });
  }
};


let adminCreate = async(req,res) => {
    let {name,email,password} = req.body
    let find = await User.findOne({email})
    if(find){
        return res.status(400).send("Email already exits.. Please try another email")
    }
    if(req.user.role !== "admin"){
        return res.status(400).json({ error: "Access denied" });
    }
    let hashedPassword = await bcrypt.hash(password, 10);
    let insert = new User({
        name, email, password:hashedPassword, role:"admin"
    })
    insert.save().then(()=>{
        return res.status(200).send("SignUp Successfully")
    }).catch((err)=>{
        return res.status(400).send("Error! User not created")
    })
}

let adminLogin = async(req,res) => {
    let {email,password} = req.body
    let find = await User.findOne({email})
    if(!find){
        return res.status(400).send("Admin not found..")
    }
    if(find.role != 'admin'){
        return res.status(300).send("You're not admin..")
    }
    let isMatch = await bcrypt.compare(password, find.password)
    if(!isMatch){
        return res.status(400).send("Invalid password")
    }
    const token = generateToken(find)
    return res.status(200).json({Congratulations : "Logged In as Admin", token})
}

let login = async (req, res) => {
  try {
    let { email, password } = req.body;

    let find = await User.findOne({ email });
    if (!find) {
      return res.status(400).json({ message: "User not found" });
    }

    let isMatch = await bcrypt.compare(password, find.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = generateToken(find);
    return res.status(200).json({
      message: "Logged In",
      token: token,
      user: {
        id: find._id,
        name: find.name,
        email: find.email
      }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};



module.exports = {signup,login,adminLogin,adminCreate}