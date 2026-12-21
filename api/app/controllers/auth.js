const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const saltRounds = 10; //sets the intensity of the encoding
const { User } = require('../models');
const { ValidationError } = require('sequelize');

exports.registerUser = async (req, res) => {
  const { email, password, firstName, lastName } = req.body;

  try {
    const hash = await bcrypt.hash(password, saltRounds);
    const user = await User.create({
      email,
      password: hash,
      firstName,
      lastName,
    });
    const token = jwt.sign({ id: user.id }, process.env.SECRET);
    return res.json({
      token,
      loggedIn: true,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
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

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(422).send({ error: 'You need an email and password' });
  }

  try {
    const [user] = await User.findAll({
      where: {
        // TODO: What happens if unable to find user?
        email,
      },
    });
    if (!user) {
      return res.status(401).send({ error: 'Wrong email or password.' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).send({ error: 'Wrong email or password.' });
    }
    const token = jwt.sign({ id: user.id }, process.env.SECRET);
    res.json({
      token,
      loggedIn: true,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ error: 'Something went wrong. Please try again later.' });
  }
};
