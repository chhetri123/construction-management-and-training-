const express = require("express");
const { auth } = require("../../middleware/authMiddleware");
const validate = require("../../middleware/validate");
const {
  scheduleValidation,
  editScheduleValidation,
  deleteScheduleValidation,
} = require("../../validations/scheduleValidation");
const {
  addSchedule,
  getSchedule,
  editSchedule,
  deleteSchedule,
  getScheduleByCourse,
  getTutorsByCourse,
} = require("../../controllers/scheduleController");
const authorize = require("../../middleware/authorize");
const scheduleRoute = express.Router();

scheduleRoute.post(
  "/",
  auth,
  authorize("admin"),
  validate(scheduleValidation),
  addSchedule
);

scheduleRoute.put(
  "/:id",
  auth,
  authorize("admin"),
  validate(editScheduleValidation),
  editSchedule
);

scheduleRoute.delete(
  "/:id",
  auth,
  authorize("admin"),
  validate(deleteScheduleValidation),
  deleteSchedule
);

scheduleRoute.get("/:id", auth, authorize("admin"), getSchedule);

scheduleRoute.get(
  "/course/:courseId/tutors",
  auth,
  authorize("admin"),
  getTutorsByCourse
);

// Route to get schedules by course with pagination
scheduleRoute.get(
  "/course/:courseId",
  auth,
  authorize("admin"),
  getScheduleByCourse
);

module.exports = scheduleRoute;
