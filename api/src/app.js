const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const path = require("path");

const config = require("./config");
const { errorConverter, errorHandler } = require("./middleware/errorHandler");

const authRoute = require("./routes/public/authRoute");
const ApiError = require("./utils/ApiError");
const userRoute = require("./routes/user/userRoute");
const scheduleRoute = require("./routes/admin/scheduleRoute");
const kycRoute = require("./routes/kycRoute");
const enrollRoute = require("./routes/admin/enrollmentRoute");
const publicRoutes = require("./routes/public");
const adminRoutes = require("./routes/admin");
const courseRoute = require("./routes/user/courseRoute");
const jobRouter = require("./routes/admin/jobRoute");
const applicantRoute = require("./routes/admin/applicantRoute");
const constructionRoute = require("./routes/admin/constructionRoute");

const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(compression());
app.use(
  cors({
    origin: config.cors.origin.split(","),
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

if (config.env !== "producation") {
  app.use(morgan("dev"));
}

if (config.env === "producation") {
  const limiter = rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.max,
  });
  app.use("/api", limiter);
}

//Public
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/public", publicRoutes);

//Admin
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/user", userRoute);
app.use("/api/v1/course", courseRoute);
app.use("/api/v1/schedule", scheduleRoute);
app.use("/api/v1/kyc", kycRoute);
app.use("/api/v1/enroll", enrollRoute);
app.use("/api/v1/job", jobRouter);
app.use("/api/v1/applicants", applicantRoute);
app.use("/api/v1/construction", constructionRoute);

app.use((req, res, next) => {
  next(new ApiError(404, "Not found"));
});

app.use(errorConverter);
app.use(errorHandler);

module.exports = app;
