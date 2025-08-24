const express = require("express");
const dashRoute = express.Router();
const authorize = require("../../middleware/authorize");
const { auth } = require("../../middleware/authMiddleware");
const {
  calenderStat,
  totals,
  courseDetails,
  yearlyProfitDetails,
} = require("../../controllers/dashboardController");

dashRoute.get("/calendar", auth, authorize("admin"), calenderStat);
dashRoute.get("/metrices", auth, authorize("admin"), totals);
dashRoute.get("/courses", auth, authorize("admin"), courseDetails);
dashRoute.get("/yearly-revenue", auth, authorize("admin"), yearlyProfitDetails);

module.exports = dashRoute;
