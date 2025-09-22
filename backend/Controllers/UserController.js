
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../Models/UserRegister.model');
const ProductModel = require('../Models/Product.model');
require('dotenv').config();

exports.signup = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new UserModel({
      userName,
      email,
      password: hashedPassword,
    });

    await user.save();

    console.log("User successfully added");
    res.status(200).json({ message : 'Login successfull'});
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.userLogin = async(req, res)=>{
  try{
    const { userName, password} = req.body;

    const matchedUser = await UserModel.findOne({userName});
    if(!matchedUser ){
      return res.status(401).json({MessageChannel:' Invalid username or password'});
    }
    const isPasswordvalid = await bcrypt.compare(password, matchedUser.password);
    if(!isPasswordvalid){
      return res.status(401).json({ message : 'Invalid username or password'});
    }
   res.status(200).json({ status: true, message: 'Login successful' });
  } catch{ (err)
    res.status(500).json({ message : 'Internal server Error'})
  }
};

exports.getProductList = async (req, res) =>{
  try{
    const products = await ProductModel.find();
    res.status(200).json({ products})
  }catch{
    console.error('Error fetching product list :', error.message);
    res.status(500).json({message :'Internal Server Error'})
    
  }
};

exports.getProductDetails = async (req, res) => {
  try {
    const product = await ProductModel.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Details not found" });
    }
    res.json({ details: product });
  } catch (error) {
    console.error("Error fetching product details:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};