
const ProductModel = require('../Models/Product.model');
const productModel = require('../Models/Product.model');
const UserRegisterModel = require('../Models/UserRegister.model');


exports.addProduct = async (req, res) => {
    try {
        const { imageUrl, brand, title, color,
            quantity,
            price,
            discountedPrice,
            discountPercentage,
            topCategory,
            secondCategory,
            thirdCategory,
            description,
            sizeS,
            sizeM,
            sizeL
        } = req.body
        const product = new productModel({
            imageUrl,
            brand,
            title,
            color,
            quantity,
            price,
            discountedPrice,
            discountPercentage,
            topCategory,
            secondCategory,
            thirdCategory,
            description,
            sizeS,
            sizeM,
            sizeL
        });
        await product.save();
        console.log('product successfully added');
        res.status(200).json({ message: 'product add succesfull' })
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};
exports.getuserList = async (req, res) =>{
    try{
        const users = await UserRegisterModel.find();
        res.status(200).json({ users})
    } catch{
        console.error('error fetching user list :', error.message);
        res.status(500).json({message:'Internal server error'})
    }
};


exports.getAdminProductList = async (req, res) =>{
  try{
    const products = await ProductModel.find();
    res.status(200).json({ products})
  }catch{
    console.error('Error fetching product list :', error.message);
    res.status(500).json({message :'Internal Server Error'})
    
  }
};