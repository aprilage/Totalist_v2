// load in the model
const { Item, ShoppingList } = require('../models');

const findOwnedItem = async (itemId, userId) => {
    const item = await Item.findByPk(itemId);
    if (!item) {
        return null;
    }

    const list = await ShoppingList.findOne({
        where: { id: item.shoppingListId, userId: userId },
    });
    if (!list) {
        return null;
    }
    return item;
}

//find one item by id
exports.getOneById = async (req, res) => {
    //get the id from the route params
    const { id } = req.params;
    // search the item model for the list item
    const item = await findOwnedItem(id, req.user.id);
    if (!item) {
        // return not found code 404
        res.status(404).send({ error: 'Item not found.' });
        return;
    }
    // if the list items is found send it back
    res.json(item)
}

// add a new list item
exports.createItem = async (req, res) => {
    const { name, costPerItem, quantity, isComplete, shoppingListId, store } = req.body;

    const list = await ShoppingList.findOne({
        where: { id: shoppingListId, userId: req.user.id },
    });
    if (!list) {
        res.status(404).send({ error: "List not found." });
        return;
    }

    // create the new item and save the new id
    const id = await Item.create({ name, costPerItem, quantity, isComplete, shoppingListId, store });
    // send the new id back to the request
    res.json({ id });
}

// update a list item
exports.updateItem = async (req, res) => {
    // get the id from the route params
    const { id } = req.params;
    const item = await findOwnedItem(id, req.user.id);
    if (!item) {
        res.status(404).send({ error: 'Item not found.' });
        return;
    }
    const { name, costPerItem, quantity, store, isComplete } = req.body;
    // update the list item with any data form the req.body and the id
    await Item.update({ name, costPerItem, quantity, store, isComplete }, {
        where: { id }
    });

    res.sendStatus(200);
}

exports.removeItem = async (req, res) => {
    // get the id from the route
    const { id } = req.params;
    const item = await findOwnedItem(id, req.user.id);
    if (!item) {
        res.status(404).send({ error: 'Item not found.' });
        return;
    }
    // remove the list item only after checking ownership
    await Item.destroy({ where: { id } });
    // send a good status code
    res.sendStatus(200)
}

