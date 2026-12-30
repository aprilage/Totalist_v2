// load in the models
const { User, ShoppingList, Item } = require('../models');
const { ValidationError } = require('sequelize');

exports.getOneById = async (req, res) => {
  const { id } = req.params;
  const user = await User.findByPk(id, {
    attributes: { exclude: ['password'] },
    include: [{ model: ShoppingList, include: [Item] }],
  });
  if (!user) {
    res.status(404).send({ error: 'User not found.' });
    return;
  }
  // if the user is found, send it back
  res.json(user);
};

exports.updateUser = async (req, res) => {
  // get the user id from params
  const { id } = req.params;

  try {
    const { firstName, lastName, email } = req.body;
    const updateUser = await User.update({ firstName, lastName, email }, { where: { id } });
    res.json(updateUser);
  } catch (error) {
    // user error
    if (error instanceof ValidationError) {
      return res.status(422).send({ error: error.errors[0].message });
    }
    // server error
    console.error(error);
    return res.status(500).send({ error: 'Something went wrong. Please try again later.' });
  }
};

// delete user account
exports.removeUser = async (req, res) => {
  const { id } = req.params;
  // destroy user
  await User.destroy({ where: { id } });
  // send a good status
  res.sendStatus(200);
};
