const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { ConnectionError } = require('sequelize');

module.exports = async (req, res, next) => {
    const { authorization } = req.headers;
    if (!authorization) {
        return res.status(401).send({ error: 'You must be logged in' })
    }
    const token = authorization.replace('Bearer ', '');
    let user;
    try {
        const payload = jwt.verify(token, process.env.SECRET);
        const { id } = payload;
        user = await User.findByPk(id);
    } catch (err) {
        if (err instanceof jwt.JsonWebTokenError) {
            return res.status(401).send({ error: 'Unauthorized. Please log in again.' });
        }
        if (err instanceof ConnectionError) {
            console.error(err.message)
            return res.status(503).send({ error: 'Service unavailable.' });
        }
        console.error(err)
        return res.status(500).send({ error: 'Something went wrong.' });
    }
    if (!user) {
        return res.status(401).send({ error: 'Account not active.' });
    }
    req.user = user;
    next();
}