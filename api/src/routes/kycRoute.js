const express = require("express");
const { auth } = require("../middleware/authMiddleware");
const {
  uploadFiles,
  submitKYC,
  kycVerification,
  fetchKYCs,
  deleteKyc,
  getKycById,
  updateKyc,
} = require("../controllers/KycController");
const validate = require("../middleware/validate");
const { kycValidation } = require("../validations/kycValidation");
const { upload } = require("../middleware/upload");
const authorize = require("../middleware/authorize");
const kycRoute = express.Router();

kycRoute.post("/upload", auth, upload, uploadFiles);
kycRoute.post("/submit", auth, validate(kycValidation), submitKYC);
kycRoute.put("/verify/:kycId", auth, authorize("admin"), kycVerification);
kycRoute.put("/:kycId", auth, validate(kycValidation), updateKyc);
kycRoute.get("/", auth, authorize("admin"), fetchKYCs);
kycRoute.get("/:id", auth, authorize("admin"), getKycById);
kycRoute.delete("/:id", auth, authorize("admin"), deleteKyc);

module.exports = kycRoute;
