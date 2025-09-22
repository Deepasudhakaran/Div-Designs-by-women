// backend/Routes/AdminRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../Controllers/AdminController');

router.post('/addproduct', adminController.addProduct)

router.get('/users', adminController.getuserList)
module.exports = router;  