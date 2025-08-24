const express = require("express");
const jobRouter = express.Router();
const { auth } = require("../../middleware/authMiddleware");
const authorize = require("../../middleware/authorize");
const {
  addJob,
  editJob,
  delJob,
  getAllJob,
  getJobDetail,
  imageUpload,
} = require("../../controllers/jobController");
const validate = require("../../middleware/validate");
const {
  jobValidation,
  jobUpdateValidation,
} = require("../../validations/jobValidation");
const { jobUpload } = require("../../middleware/upload");

jobRouter.post("/", auth, authorize("admin"), addJob);
jobRouter.put(
  "/:id",
  auth,
  authorize("admin"),
  validate(jobUpdateValidation),
  editJob
);
jobRouter.post("/upload", auth, authorize("admin"), jobUpload, imageUpload);
jobRouter.delete("/:id", auth, authorize("admin"), delJob);
jobRouter.get("/", auth, authorize("admin"), getAllJob);
jobRouter.get("/:id", auth, authorize("admin"), getJobDetail);

module.exports = jobRouter;
