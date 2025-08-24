const express = require("express");
const {
  postQuota,
  uploadDocuments,
} = require("../../controllers/quotaController");
const { quotaValidation } = require("../../validations/quotaValidation");
const validate = require("../../middleware/validate");
const { quotaUpload } = require("../../middleware/upload");

const quotaRoute = express.Router();

quotaRoute.post("/", validate(quotaValidation), postQuota);
quotaRoute.post("/upload-document", quotaUpload, uploadDocuments);

module.exports = quotaRoute;
