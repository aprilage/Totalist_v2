// import the express router
const router = require('express').Router();
// import the list controller
const shoppinglistCtrl = require('../controllers/shoppinglist');
const asyncHandler = require('../middlewares/asyncHandler');
// GET /shoppinglists route
router.get('/', asyncHandler(shoppinglistCtrl.getAll));
// GET /list/:id
router.get('/:id', asyncHandler(shoppinglistCtrl.getOneById));
// GET users lists
// router.get('/:id/lists', shoppinglistCtrl.getListCollection)
// POST /lists
router.post('/', asyncHandler(shoppinglistCtrl.createShoppinglist));
router.put('/:id', asyncHandler(shoppinglistCtrl.updateShoppinglist));
router.delete('/:id', asyncHandler(shoppinglistCtrl.deleteShoppinglist))

// export the route from this file
module.exports = router;

