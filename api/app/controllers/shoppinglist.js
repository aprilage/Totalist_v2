// load in the list model
const { ShoppingList, Item } = require('../models');

exports.getAll = async (req, res) => {
    const userId = req.user.id;
    const listCollection = await ShoppingList.findAll({
        where: { userId },
        include: Item
    });
    res.json(listCollection)
};


exports.getOneById = async (req, res) => {
    const { id } = req.params;
    const list = await ShoppingList.findOne({
        where: { id, userId: req.user.id },
        include: Item
    });
    if (!list) {
        // return a 404 not found code
        res.status(404).send({ error: 'List not found.' });
        return;
    }
    // if the list is found send it back
    res.json(list);
}

// add a new list
exports.createShoppinglist = async (req, res) => {
    // get the title from the request body
    const { title } = req.body;
    // create the item and save the new id
    const id = await ShoppingList.create({ title, userId: req.user.id });
    res.json({ id })
}

// update a list title
exports.updateShoppinglist = async (req, res) => {
    const { id } = req.params;
    const { title } = req.body;
    const [updatedCount] = await ShoppingList.update({ title }, { where: { id, userId: req.user.id } });
    if (updatedCount === 0) {
        return res.status(404).send({ error: 'List not found.' });
    }
    res.sendStatus(200);
}

// delete list
exports.deleteShoppinglist = async (req, res) => {
    // get the id from params
    const { id } = req.params;
    const deletedCount = await ShoppingList.destroy({ where: { id, userId: req.user.id } });
    if (deletedCount === 0) {
        return res.status(404).send({ error: 'List not found.' });
    }
    res.sendStatus(200);
}
