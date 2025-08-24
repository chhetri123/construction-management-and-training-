const express = require("express");
const { auth } = require("../../middleware/authMiddleware");
const authorize = require("../../middleware/authorize");
const {
  changePasswordValidation,
} = require("../../validations/userValidation");
const validate = require("../../middleware/validate");
const {
  userProfile,
  getEnrolledCourse,
  passwordUpdate,
  getUsers,
} = require("../../controllers/userController");
const bookmarkRoute = require("./bookmarkRoute");

const userRoute = express.Router();

userRoute.use("/bookmark-course", auth, authorize("student"), bookmarkRoute);
userRoute.get("/profile", auth, userProfile);
userRoute.get("/tutors", auth, getUsers);
userRoute.get("/enrolled-courses", auth, getEnrolledCourse);
userRoute.put(
  "/change-password",
  auth,
  validate(changePasswordValidation),
  passwordUpdate
);

module.exports = userRoute;
