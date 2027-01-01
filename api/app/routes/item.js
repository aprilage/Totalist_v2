const router = require('express').Router();
const itemCtrl = require('../controllers/item');
const asyncHandler = require('../middlewares/asyncHandler');
// GET /item/:id
router.get('/:id', asyncHandler(itemCtrl.getOneById));
// POST /item
router.post('/', asyncHandler(itemCtrl.createItem));
// PUT /item/:id
router.put('/:id', asyncHandler(itemCtrl.updateItem));
// DELETE /item/:id
router.delete('/:id', asyncHandler(itemCtrl.removeItem));
// export the route from this file
module.exports = router;
