const express = require("express");
const router = express.Router();
const { getPublicTutors } = require("../../controllers/userController");

// Route to get public tutors
router.get("/tutors", getPublicTutors);

module.exports = router;
