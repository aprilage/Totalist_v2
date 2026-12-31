// import express router
const router = require('express').Router();
// import the user controller
const userCtrl = require('../controllers/user');
// GET /user/:id
router.get('/:id', userCtrl.getOneById);
// PUT /user/:id
router.put('/:id', userCtrl.updateUser);
// DELETE /user/:id
router.delete('/:id', userCtrl.removeUser);
// export the routes from this file
module.exports = router;
