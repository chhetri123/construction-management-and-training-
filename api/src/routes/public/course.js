const express = require("express");
const {
  getAllCourses,
  publicCourseDetails,
} = require("../../controllers/courseController");
const coursePublic = express.Router();

coursePublic.get("/:slug", publicCourseDetails);
coursePublic.get("/", getAllCourses);

module.exports = coursePublic;
