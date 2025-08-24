const bcrypt = require("bcryptjs");
const catchAsync = require("../utils/catchAsync");
const ApiError = require("../utils/ApiError");
const admin = require("../config/firebase.config");
const { success, error } = require("../utils/responseHandler");
const User = require("../model/UserSchema");
const { generateToken } = require("../utils/tokenService");
const emailService = require("./../services/email");
const {
  checkUserStatus,
  validateUserStatus,
} = require("../utils/statusChecker");

const handleLogin = async (res, user, data) => {
  const { password } = data;

  const statusValid = checkUserStatus(user, res);
  if (statusValid !== true) {
    return;
  }

  const isCorrect = await bcrypt.compare(password, user.password);
  if (!isCorrect) {
    return error(res, 404, "Invalid Credentials");
  }

  const accessToken = generateToken(user);
  success(res, 200, "Successful User Login", { user, accessToken });
};

const handleSignup = async (res, data) => {
  const { first_name, last_name, password, confirmPassword, role, email } =
    data;
  try {
    const user = await User.findOne({ email });

    if (user) {
      return error(res, 403, "Email is already registered");
    }

    if (password !== confirmPassword) {
      return error(res, 403, "Passwords don't match");
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const userAdd = new User({
      first_name: first_name,
      last_name: last_name,
      email: email,
      role: role,
      password: hashPassword,
      provider: "local",
    });

    const newUser = await userAdd.save();
    success(res, 200, "Successfull User Registration", { newUser });
  } catch (err) {
    console.log(err);
    throw err.message;
  }
};
const workerSignup = catchAsync(async (req, res) => {
  const { first_name, last_name, email, password, confirmPassword } = req.body;
  await handleSignup(
    res,
    (data = {
      first_name,
      last_name,
      email,
      password,
      confirmPassword,
      role: "worker",
    })
  );
});

const trainerSignup = catchAsync(async (req, res) => {
  const { first_name, last_name, email, password, confirmPassword } = req.body;
  await handleSignup(
    res,
    (data = {
      first_name,
      last_name,
      email,
      password,
      confirmPassword,
      role: "student",
    })
  );
});
const login = catchAsync(async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select(
    "+password"
  );
  if (!user) {
    return error(res, 404, "User Not Found");
  }
  if (user.role !== "student") {
    return error(res, 403, "You don't have permission to login !!");
  }

  await handleLogin(res, user, {
    email: req.body.email,
    password: req.body.password,
  });
});

const adminLogin = catchAsync(async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select(
    "+password"
  );

  if (!user) {
    return error(res, 404, "User Not Found");
  }
  if (user.role !== "admin") {
    return error(res, 403, "You don't have permission to login !!");
  }
  await handleLogin(res, user, {
    password: req.body.password,
  });
});

const checkToken = catchAsync(async (req, res) => {
  success(res, 200, "success", { user: req.user });
});

const handleSocialAuth = async (provider, firebaseUser) => {
  let user = await User.findOne({ email: firebaseUser.email });

  if (user) {
    if (user.provider === "local") {
      throw new ApiError(400, "Email already registered with password login");
    }

    // Check user status using utility module
    validateUserStatus(user);

    const providerId = `${provider}Id`;
    if (user.provider === provider && user[providerId] !== firebaseUser.uid) {
      user[providerId] = firebaseUser.uid;
      await user.save();
    }
  } else {
    const userData = {
      email: firebaseUser.email,
      first_name: firebaseUser.displayName.split(" ")[0],
      last_name: firebaseUser.displayName.split(" ").slice(1).join(" "),
      profile_url: firebaseUser.photoURL,
      email_verified: true,
      provider,
      role: "student",
      status: "active", // Set default status for new social auth users
    };
    userData[`${provider}Id`] = firebaseUser.uid;
    user = await User.create(userData);
  }

  const accessToken = generateToken(user);
  return { user, accessToken };
};

const googleSignIn = catchAsync(async (req, res) => {
  const { token } = req.body;
  if (!token) {
    throw new ApiError(400, "Google access token is required");
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    const firebaseUser = await admin.auth().getUser(decodedToken.uid);
    const result = await handleSocialAuth("google", firebaseUser);
    success(res, 200, "Successfully authenticated with Google", result);
  } catch (error) {
    throw new ApiError(401, error.message || "Invalid token");
  }
});

const facebookSignIn = catchAsync(async (req, res) => {
  const { token } = req.body;
  if (!token) {
    throw new ApiError(400, "Facebook access token is required");
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    const firebaseUser = await admin.auth().getUser(decodedToken.uid);

    const result = await handleSocialAuth("facebook", firebaseUser);
    success(res, 200, "Successfully authenticated with Facebook", result);
  } catch (error) {
    throw new ApiError(401, error.message || "Invalid token");
  }
});
const forgotPassword = catchAsync(async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "No user found with this email address");
  }
  // Generate reset token and OTP
  const { resetToken, otp } = user.createPasswordResetToken();
  await user.save();

  try {
    await emailService.sendResetMail(user.email, {
      name: user.first_name,
      title: "Reset Your Password",
      otp: otp,
      // resetUrl: resetUrl,
      expiryTime: 30, // 30 minutes
    });
    success(res, 200, "Password reset instructions sent to email");
  } catch (err) {
    user.resetPasswordToken = undefined;
    user.resetPasswordOTP = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    throw new ApiError(500, "Error sending password reset email");
  }
});

const verifyForgetPasswordOTP = catchAsync(async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({
    email,
    resetPasswordExpires: { $gt: Date.now() },
  }).select("+resetPasswordOTP +resetPasswordToken");

  if (!user) {
    throw new ApiError(400, "Invalid or expired OTP");
  }

  const isValidOTP = await user.compareOTP(otp);
  if (!isValidOTP) {
    throw new ApiError(400, "Invalid OTP");
  }
  await user.save();
  success(res, 200, "OTP verified successfully", {
    resetToken: user.resetPasswordToken,
  });
});
const emailVerifyOTP = catchAsync(async (req, res) => {
  const { email, otp } = req.body;
  const user = await User.findOne({
    email,
    resetPasswordExpires: { $gt: Date.now() },
  }).select("+resetPasswordOTP +resetPasswordExpires");

  if (!user) {
    throw new ApiError(400, "Invalid or expired OTP");
  }

  const isValidOTP = await user.compareOTP(otp);
  if (!isValidOTP) {
    throw new ApiError(400, "Invalid OTP");
  }

  // Set email as verified
  user.email_verified = true;
  user.resetPasswordOTP = undefined;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  success(res, 200, "Email verified successfully");
});

const verifyEmail = catchAsync(async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return error(res, 400, "User not found");
  }

  if (user.email_verified) {
    return error(res, 400, "Email is already verified");
  }

  // Generate verification token and OTP
  const { otp } = user.createOTP();
  await user.save();

  try {
    // for testing
    await emailService.sendVerificationMail(user.email, {
      name: user.first_name,
      title: "Verify Your Email",
      otp: otp,
      expiryTime: 30,
    });

    success(res, 200, "Email verification instructions sent in your mail");
  } catch (err) {
    user.resetPasswordOTP = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    error(res, 500, "Error sending email verification");
  }
});

const resetPassword = catchAsync(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  const user = await User.findOne({
    resetPasswordToken: token,
    resetPasswordExpires: { $gt: Date.now() },
  }).select(
    "+password +resetPasswordToken +resetPasswordOTP +resetPasswordExpires"
  );
  if (!user) {
    throw new ApiError(400, "Invalid or expired reset token");
  }

  // Update password
  user.password = await bcrypt.hash(password, 10);
  user.resetPasswordToken = undefined;
  user.resetPasswordOTP = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();
  success(res, 200, "Password reset successful");
  await emailService.sendNotificationEmail(
    user.email,
    {
      name: user.first_name,
      title: "Password Reset Successful",
      message:
        "Your password has been successfully reset. If you didn't perform this action, please contact support immediately.",
    },
    "notification"
  );
});

module.exports = {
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
};
