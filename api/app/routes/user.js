const router = require('express').Router();
const userCtrl = require('../controllers/user');
const asyncHandler = require('../middlewares/asyncHandler');
// GET /user/:id
router.get('/:id', asyncHandler(userCtrl.getOneById));
// PUT /user/:id
router.put('/:id', asyncHandler(userCtrl.updateUser));
// DELETE /user/:id
router.delete('/:id', asyncHandler(userCtrl.removeUser));
// export the routes from this file
module.exports = router;
