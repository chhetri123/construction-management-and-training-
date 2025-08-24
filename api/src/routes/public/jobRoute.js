const express = require("express");
const {
  fetchPublicJobDetail,
  getAllPublicJob,
} = require("../../controllers/jobController");
const {
  applyWork,
  applicantCVUpload,
} = require("../../controllers/applicantController");
const jobPublic = express.Router();
const validate = require("../../middleware/validate");
const {
  applicantValidation,
} = require("../../validations/applicantValidation");
const upload = require("../../middleware/upload");

jobPublic.post("/upload", upload.cvUpload, applicantCVUpload);
jobPublic.post("/:id/apply", validate(applicantValidation), applyWork);
jobPublic.get("/", getAllPublicJob);
jobPublic.get("/:id", fetchPublicJobDetail);

module.exports = jobPublic;
