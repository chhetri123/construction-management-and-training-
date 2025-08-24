const express = require("express");
const bookmarkRoute = express.Router();
const validate = require("../../middleware/validate");
const { bookmarkValidation } = require("../../validations/bookmarkValidation");
const {
  toggleBookmark,
  getAllBookmarksByUser,
} = require("../../controllers/bookmarkController");

bookmarkRoute.post("/", validate(bookmarkValidation), toggleBookmark);
bookmarkRoute.get("/", getAllBookmarksByUser);

module.exports = bookmarkRoute;
