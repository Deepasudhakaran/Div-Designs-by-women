const express = require('express');
const router = express.Router();
const userController = require('../Controllers/UserController');

router.post('/insertUser', userController.signup);
router.post('/userlogin', userController.userLogin);

router.get('/getproduct', userController.getProduct);

module.exports = router;
