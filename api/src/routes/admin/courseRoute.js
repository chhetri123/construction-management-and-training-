const express = require("express");
const courseRoute = express.Router();
const {
  addCourse,
  editCourse,
  deleteCourse,
  thumbNail,
  courseDetails,
  getCoursesByAdmin,
  updateStatus,
} = require("../../controllers/courseController");
const { getScheduleById } = require("../../controllers/scheduleController");
const {
  courseValidation,
  editCourseValidation,
  deleteCourseValidation,
} = require("../../validations/courseValidation");

const { thumbnailUpload } = require("../../middleware/upload");
const { auth } = require("../../middleware/authMiddleware");
const validate = require("../../middleware/validate");
const authorize = require("../../middleware/authorize");

courseRoute.use(auth, authorize("admin"));
courseRoute.get("/schedule/:id", auth, getScheduleById);
courseRoute.post("/thumbnail", thumbnailUpload, thumbNail);
courseRoute.put("/:id", validate(editCourseValidation), editCourse);
courseRoute.delete("/:id", validate(deleteCourseValidation), deleteCourse);
courseRoute.get("/details/:courseId", courseDetails);
courseRoute.post("/", validate(courseValidation), addCourse);
courseRoute.patch("/:id/status", updateStatus);
courseRoute.get("/", getCoursesByAdmin);
courseRoute.put("/:id", validate(editCourseValidation), editCourse);
courseRoute.delete("/:id", validate(deleteCourseValidation), deleteCourse);

module.exports = courseRoute;
