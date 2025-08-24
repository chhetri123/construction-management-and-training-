const express = require("express");
const { getHomePage } = require("../../../controllers/cms/homepageController");
const { getAboutPage } = require("../../../controllers/cms/aboutController");
const { getGallery } = require("../../../controllers/cms/galleryController");
const {
  getTestimonials,
} = require("../../../controllers/cms/testimonialController");
const publicPoliciesRouter = require("./policiesRoute");
const cmsRouter = express.Router();

cmsRouter.get("/homepage", getHomePage);
cmsRouter.get("/about", getAboutPage);
cmsRouter.get("/gallery", getGallery);
cmsRouter.get("/testimonial", getTestimonials);
cmsRouter.use("/", publicPoliciesRouter);

module.exports = cmsRouter;
