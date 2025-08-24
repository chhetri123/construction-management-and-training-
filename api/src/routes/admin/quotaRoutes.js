const express = require("express");
const {
  getQuotas,
  getQuotaById,
  updateQuotaStatus,
} = require("../../controllers/quotaController");

const { auth } = require("../../middleware/authMiddleware");
const authorize = require("../../middleware/authorize");
const quotaRoute = express.Router();

// // Admin routes
quotaRoute.use(auth, authorize("admin"));
quotaRoute.get("/", getQuotas);
quotaRoute.get("/:id", getQuotaById);
quotaRoute.patch("/:id/status", updateQuotaStatus);

module.exports = quotaRoute;
