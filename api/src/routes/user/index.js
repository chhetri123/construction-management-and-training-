const express = require("express");
const router = express.Router();

const courseRoutes = require("./courseRoute");
const userRoute = require("./userRoute");

router.use(userRoute);
router.use("/course", courseRoutes);

module.exports = router;
