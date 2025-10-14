// backend/Routes/AdminRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../Controllers/AdminController');

router.post('/addproduct', adminController.addProduct)

router.get('/users', adminController.getuserList);
router.get('/getproducts', adminController.getAdminProductList)
router.get('/stats' , adminController.getDashboard);
router.get("/productsdetails/:id", adminController.getAdminProductDetails);

module.exports = router;  