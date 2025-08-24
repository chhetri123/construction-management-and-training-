const express = require("express");
const { applicants } = require("../../controllers/applicantController");
const applicantRoute = express.Router();

applicantRoute.get("/", applicants);

module.exports = applicantRoute;
