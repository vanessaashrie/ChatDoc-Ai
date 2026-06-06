const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");

const uploadRoutes = require("./src/routes/upload.routes");
const chatRoutes = require("./src/routes/chat.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "ChatDoc-AI Backend Running 🚀" });
});

app.use("/api/upload", uploadRoutes);
app.use("/api/chat", chatRoutes);

module.exports = app;