const express = require("express");
const { getScheduleById } = require("../../controllers/scheduleController");
const { auth } = require("../../middleware/authMiddleware");
const courseRoute = express.Router();

courseRoute.get("/schedule/:id", auth, getScheduleById);

module.exports = courseRoute;
