const express = require("express");
const { postContact } = require("../../controllers/contactController");

const { contactValidation } = require("../../validations/contactValidation");
const validate = require("../../middleware/validate");
const contactRoute = express.Router();

contactRoute.post("/", validate(contactValidation), postContact);

module.exports = contactRoute;
