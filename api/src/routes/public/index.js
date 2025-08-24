const express = require("express");
const publicRoutes = express.Router();

const jobPublic = require("./jobRoute");
const contactPublic = require("./contactRoute");
const courseRoutes = require("./course");
const quotaRoute = require("./quotaRoute");
const cmsRouter = require("./cms");
const userRoutes = require("./userRoute");

publicRoutes.use("/user", userRoutes);
publicRoutes.use("/course", courseRoutes);
publicRoutes.use("/job", jobPublic);
publicRoutes.use("/contact", contactPublic);
publicRoutes.use("/quota", quotaRoute);
publicRoutes.use("/", cmsRouter);

module.exports = publicRoutes;
