const express = require("express");
const {
  enrollment,
  fetchEnrollments,
} = require("../../controllers/enrollmentController");
const { auth } = require("../../middleware/authMiddleware");
const authorize = require("../../middleware/authorize");
const enrollRoute = express.Router();

enrollRoute.post("/:scheduleId", auth, authorize("student"), enrollment);
enrollRoute.get("/", auth, authorize("admin"), fetchEnrollments);

module.exports = enrollRoute;
