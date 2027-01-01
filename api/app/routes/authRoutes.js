const router = require('express').Router();
const authCtrl = require('../controllers/auth');
const asyncHandler = require('../middlewares/asyncHandler');


router.post('/register', asyncHandler(authCtrl.registerUser));
router.post('/login', asyncHandler(authCtrl.loginUser));

module.exports = router;
