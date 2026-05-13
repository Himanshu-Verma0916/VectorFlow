const express = require("express");
const Router = express.Router();

const auth = require("../middleware/auth");
const upload = require("../middleware/uploadMiddleware");
const {uploadFile} = require("../controllers/uploadController");

Router.post("/upload", auth, upload.single("file"), uploadFile);

module.exports = Router;