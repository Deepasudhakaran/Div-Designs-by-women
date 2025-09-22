const mongoose = require('mongoose');
const adminSchema = new mongoose.Schema({
    imageUrl: { type: String, required: true },
    brand: { type: String, required: true },
    title: { type: String, required: true },
    color: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    discountedPrice: { type: Number, required: true },
    discountPercentage: { type: Number, required: true },
    topCategory: { type: String, required: true },
    secondCategory: { type: String, required: true },
    thirdCategory: { type: String, required: true },
    description: { type: String, required: true },
    sizeS: { type: Number, required: true },
    sizeM: { type: Number, required: true },
    sizeL: { type: Number, required: true },
});
module.exports = mongoose.model('Product', adminSchema);

