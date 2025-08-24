const express = require("express");
const homepageRouter = express.Router();
const {
  createOraddHomePage,
  uploadHomePage,
  deleteHome,
  getHomePage,
} = require("../../../controllers/cms/homepageController");
const { homePageUpload } = require("../../../middleware/upload");
const { auth } = require("../../../middleware/authMiddleware");
const authorize = require("../../../middleware/authorize");

homepageRouter.post(
  "/",
  auth,
  authorize("admin"),
  // validate(homepageValidation),
  createOraddHomePage
);
homepageRouter.get("/", auth, authorize("admin"), getHomePage);
homepageRouter.post(
  "/upload",
  auth,
  authorize("admin"),
  homePageUpload,
  uploadHomePage
);
homepageRouter.delete("/", auth, authorize("admin"), deleteHome);

module.exports = homepageRouter;
