const express = require("express");
const router = express.Router();
const userRoute = require("./userRoute");
const { auth } = require("../../middleware/authMiddleware");
const authorize = require("../../middleware/authorize");
const { upload } = require("../../middleware/upload");
const { uploadFiles } = require("../../controllers/KycController");

const courseRoutes = require("./courseRoute");
const applicantRoutes = require("./applicantRoute");
const dashRoute = require("./dashRoute");
const smsRoute = require("./smsRoute");
const quotaRoute = require("./quotaRoutes");
const homepageRouter = require("./cms/homePageRoute");
const aboutRoute = require("./cms/aboutRoute");
const galleryRoute = require("./cms/galleryRoute");
const testimonialRoute = require("./cms/testimonialRoute");
const policiesRoute = require("./cms/policiesRoute");
const scheduleRoutes = require("./scheduleRoute");
const jobRouter = require("./jobRoute");
const constructionCMSRouter = require("./cms/constructionCMSRoute");

router.use("/course", courseRoutes);

router.use("/schedule", scheduleRoutes);
router.use("/user", userRoute);
router.use("/applicant-list", applicantRoutes);
router.use("/construction/quota", quotaRoute);
router.use("/dash", dashRoute);
router.use("/homepage", homepageRouter);
router.use("/about", aboutRoute);
router.use("/gallery", galleryRoute);
router.use("/testimonial", testimonialRoute);
router.use("/career", jobRouter);
router.use("/upload", auth, authorize("admin"), upload, uploadFiles);
router.use("/message", smsRoute);
router.use("/", policiesRoute);
router.use("/construction", constructionCMSRouter);

module.exports = router;
