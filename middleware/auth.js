let jwt = require('jsonwebtoken');
let User = require('../models/user');

require('dotenv').config();

let authenticate = async (req, res, next) => {
    try {
        let token = req.header('Authorization').replace('Bearer ', '');
        let decoded = jwt.verify(token, process.env.JWT_SECRET || 'abracadabra');

        let user = await User.findOne({
            _id: decoded._id,
            'tokens.token': token
        });

        if (!user) {
            throw new Error();
        }

        req.token = token;
        req.user = user;
        next();

    } catch (error) {
        console.log('AUTH ERROR:', error.message);
        res.status(401).send({ error: 'Please authenticate the user' });
    }
};

module.exports = authenticate;