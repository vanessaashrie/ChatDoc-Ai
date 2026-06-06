const express = require("express");
const router = express.Router();
const { uploadPDF } = require("../controllers/upload.controller");
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("file"), uploadPDF);

module.exports = router;