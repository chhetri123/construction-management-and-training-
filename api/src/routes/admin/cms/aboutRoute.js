const express = require("express");
const {
  createOraddAboutUs,
  aboutUpload,
  deleteAbout,
  getAboutPage,
} = require("../../../controllers/cms/aboutController");
const { aboutPageUpload } = require("../../../middleware/upload");
const { aboutValidation } = require("../../../validations/aboutValidation");
const aboutRoute = express.Router();
const validate = require("../../../middleware/validate");
const { auth } = require("../../../middleware/authMiddleware");
const authorize = require("../../../middleware/authorize");

aboutRoute.post("/", auth, authorize("admin"), createOraddAboutUs);
aboutRoute.post(
  "/upload",
  auth,
  authorize("admin"),
  aboutPageUpload,
  aboutUpload
);
aboutRoute.delete("/", auth, authorize("admin"), deleteAbout);
aboutRoute.get("/", auth, authorize("admin"), getAboutPage); // Added GET route

module.exports = aboutRoute;
