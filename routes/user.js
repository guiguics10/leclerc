const express = require("express");


const router = express.Router();

// test for aws

router.get('/', (req, res) => res.send('Hello World !'));

module.exports = router;