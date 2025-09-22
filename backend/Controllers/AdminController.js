
const productModel = require('../Models/Product.model')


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