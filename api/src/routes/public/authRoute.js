const express = require("express");
const validate = require("../../middleware/validate");
const { auth } = require("../../middleware/authMiddleware");
const {
  login,
  trainerSignup,
  workerSignup,
  checkToken,
  adminLogin,
  googleSignIn,
  facebookSignIn,
  forgotPassword,
  verifyForgetPasswordOTP,
  resetPassword,
  verifyEmail,
  emailVerifyOTP,
} = require("../../controllers/authController");

const {
  signupValidate,
  loginValidate,
} = require("../../validations/authValidation");

const {
  forgotPasswordValidation,
  resetPasswordValidation,
  verifyOTPValidation,
  verifyEmailValidation,
} = require("../../validations/passwordValidation");

const authRoute = express.Router();

authRoute.post("/worker/signup", validate(signupValidate), workerSignup);
authRoute.post("/trainer/signup", validate(signupValidate), trainerSignup);
authRoute.post("/login", validate(loginValidate), login);
authRoute.post("/admin/login", validate(loginValidate), adminLogin);
authRoute.get("/me", auth, checkToken);
authRoute.post("/google", googleSignIn);
authRoute.post("/facebook", facebookSignIn);

// Password reset routes
authRoute.post(
  "/forgot-password",
  validate(forgotPasswordValidation),
  forgotPassword
);
authRoute.post(
  "/verify-otp",
  validate(verifyOTPValidation),
  verifyForgetPasswordOTP
);
authRoute.post("/verify-email", validate(verifyEmailValidation), verifyEmail);
authRoute.post(
  "/email/verify-otp",
  validate(verifyOTPValidation),
  emailVerifyOTP
);

authRoute.post(
  "/reset-password/:token",
  validate(resetPasswordValidation),
  resetPassword
);

module.exports = authRoute;
