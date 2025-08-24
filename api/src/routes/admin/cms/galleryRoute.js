const express = require("express");
const galleryRoute = express.Router();
const { galleryUpload } = require("../../../middleware/upload");
const {
  gallery,
  removeImage,
  getGallery,
} = require("../../../controllers/cms/galleryController");
const { auth } = require("../../../middleware/authMiddleware");
const authorize = require("../../../middleware/authorize");

galleryRoute.get("/", auth, authorize("admin"), getGallery);
galleryRoute.post("/", auth, authorize("admin"), galleryUpload, gallery);
galleryRoute.delete("/", auth, authorize("admin"), removeImage);
module.exports = galleryRoute;
