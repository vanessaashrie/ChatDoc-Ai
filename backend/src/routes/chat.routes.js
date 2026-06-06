const express = require("express");
const router = express.Router();
const { chatWithDoc } = require("../controllers/chat.controller");

router.post("/", chatWithDoc);

module.exports = router;