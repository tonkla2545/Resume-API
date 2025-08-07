const express = require("express");
const router = express.Router();

const { sentToEmail } = require("../controllers/email");

router.post('/sentemail',sentToEmail)


module.exports = router