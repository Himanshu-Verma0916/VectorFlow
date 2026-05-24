const express = require("express");
const Router = express.Router();

const auth = require("../middleware/auth");
const upload = require("../middleware/uploadMiddleware");
const {uploadFile, getChatHistory,getRecentUploads} = require("../controllers/uploadController");

Router.post("/upload", auth, upload.single("file"), uploadFile);
Router.get("/recent-uploads", auth, getRecentUploads);
Router.get("/chat-history", auth, getChatHistory);

module.exports = Router;