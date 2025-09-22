const express = require('express');
const router = express.Router();
const userController = require('../Controllers/UserController');

router.post('/insertUser', userController.signup);
router.post('/userlogin', userController.userLogin);

router.get('/getproduct', userController.getProductList);
router.get("/products/:id", userController.getProductDetails);

module.exports = router;
