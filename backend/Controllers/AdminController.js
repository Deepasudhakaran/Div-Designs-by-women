
const ProductModel = require('../Models/Product.model');
const productModel = require('../Models/Product.model');
const UserRegisterModel = require('../Models/UserRegister.model');


exports.addProduct = async (req, res) => {
    try {
        const { imageUrl, imageUrl2,brand, title, color,
            quantity,
            price,
            discountedPrice,
            discountPercentage,
            topCategory,
            description,
            sizeS,
            sizeM,
            sizeL
        } = req.body
        const product = new productModel({
            imageUrl,
            imageUrl2,
            brand,
            title,
            color,
            quantity,
            price,
            discountedPrice,
            discountPercentage,
            topCategory,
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

exports.getDashboard = async (req, res) =>{
  try{
    const totalUsers = await UserRegisterModel.countDocuments();
    const totalProduct = await productModel.countDocuments();
    res.status(200).json({ totalUsers,
        Products : totalProduct
    })
  }catch{
    console.error('Error fetching product list :', error.message);
    res.status(500).json({message :'Internal Server Error'})
    
  }
};


exports.getAdminProductDetails = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Details not found" });
    }
    res.json({ details: product });
  } catch (error) {
    console.error("Error fetching product details:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};