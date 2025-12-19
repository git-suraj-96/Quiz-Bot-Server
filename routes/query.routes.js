const router = require('express').Router();
const {getResponse} = require('../controllers/query.controllers.js');


router.post('/', getResponse);

module.exports = router;