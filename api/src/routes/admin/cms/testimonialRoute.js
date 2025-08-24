const express = require("express");
const {
  updateTestimonial,
  removeTestimonials,
  addTestimonial,
  getTestimonials,
  imageUpload,
  getTestimonial,
} = require("../../../controllers/cms/testimonialController");
const { testimonialUpload } = require("../../../middleware/upload");
const validate = require("../../../middleware/validate");
const {
  updateTestimonialValidation,
} = require("../../../validations/testimonialValidation");
const testimonialRoute = express.Router();

const { auth } = require("../../../middleware/authMiddleware");
const authorize = require("../../../middleware/authorize");

testimonialRoute.post("/", auth, authorize("admin"), addTestimonial);
testimonialRoute.get("/", auth, authorize("admin"), getTestimonials);
testimonialRoute.get("/:id", auth, authorize("admin"), getTestimonial);
testimonialRoute.post(
  "/upload",
  auth,
  authorize("admin"),
  testimonialUpload,
  imageUpload
);
testimonialRoute.put(
  "/:id",
  auth,
  authorize("admin"),
  validate(updateTestimonialValidation),
  updateTestimonial
);
testimonialRoute.delete("/:id", auth, authorize("admin"), removeTestimonials);

module.exports = testimonialRoute;
