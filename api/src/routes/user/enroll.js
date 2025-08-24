const express = require("express");
const { auth } = require("../../middleware/authMiddleware");
const authorize = require("../../middleware/authorize");
const { enrollment } = require("../../controllers/enrollmentController");
const userEnroll = express.Router();

userEnroll.post("/:scheduleId", auth, authorize("student"), enrollment);

module.exports = userEnroll;
