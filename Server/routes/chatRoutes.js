const express = require("express");
const Router = express.Router();
const auth = require("../middleware/auth");
const { askQuestion } = require("../controllers/chatController");

Router.post("/ask", auth, askQuestion);

module.exports = Router;