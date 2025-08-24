const express = require("express");
const { auth } = require("../../middleware/authMiddleware");
const validate = require("../../middleware/validate");
const {
  addUser,
  deleteByRole,
  getUserbyId,
  getUsers,
  tutorProfile,
  editUser,
  getStudentDetails,
  changeUserStatus,
} = require("../../controllers/userController");
const {
  editStudentValidation,
  studentValidation,
  tutorValidation,
  editTutorValidation,
} = require("../../validations/userValidation");
const authorize = require("../../middleware/authorize");
const userRoute = express.Router();

//Student Route
userRoute.post(
  "/student",
  auth,
  authorize("admin"),
  validate(studentValidation),
  addUser
);

userRoute.put(
  "/student/:id",
  auth,
  authorize("admin"),
  validate(editStudentValidation),
  editUser
);

userRoute.put("/:id/status", auth, authorize("admin"), changeUserStatus);
userRoute.get("/", auth, authorize("admin"), getUsers);
userRoute.get(
  "/student/:id/details",
  auth,
  authorize("admin"),
  getStudentDetails
);
userRoute.post(
  "/tutor",
  auth,
  authorize("admin"),
  validate(tutorValidation),
  addUser
);

userRoute.put(
  "/tutor/:id",
  auth,
  authorize("admin"),
  validate(editTutorValidation),
  editUser
);
// userRoute.delete("/tutor/:id", auth, authorize("admin"), deleteByRole("tutor"));

userRoute.get("/tutor/:id", auth, authorize("admin"), tutorProfile);

userRoute.get("/:id", auth, getUserbyId);
module.exports = userRoute;
