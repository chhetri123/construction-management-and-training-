const mongoose = require("mongoose");
const { LANGUAGE, PROVIDER, ROLE } = require("./../constraint");
const crypto = require("crypto");

const userSchema = new mongoose.Schema(
  {
    first_name: { type: String },
    last_name: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String, select: false },
    confirmPassword: { type: String },
    email: { type: String },
    email_verified: {
      type: Boolean,
      default: false,
    },
    language: {
      type: String,
      enum: LANGUAGE.VALUES,
      required: function () {
        return this.role === "tutor";
      },
    },
    googleId: {
      type: String,
      sparse: true,
    },
    facebookId: {
      type: String,
      sparse: true,
    },
    status: {
      type: String,
      enum: ["active", "banned", "deactivated"],
      default: "active",
    },
    provider_id: { type: String },
    profile_url: { type: String },
    kyc_verified: { type: Boolean, default: false },
    provider: { type: String, enum: PROVIDER.VALUES },
    role: { type: String, enum: ROLE.VALUES },
    kyc: { type: mongoose.Schema.Types.ObjectId, ref: "Kyc" },
    resetPasswordToken: { type: String, select: false },
    resetPasswordOTP: { type: String, select: false },
    resetPasswordExpires: { type: Date, select: false },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

User.prototype.createPasswordResetToken = function () {
  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Generate reset token
  const resetToken = crypto.randomBytes(32).toString("hex");

  // Hash token and set to resetPasswordToken field
  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  // Set OTP
  this.resetPasswordOTP = otp;

  // Set expiry time (30 minutes from now)
  this.resetPasswordExpires = Date.now() + 30 * 60 * 1000;

  return { resetToken, otp };
};

User.prototype.createOTP = function () {
  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Set OTP
  this.resetPasswordOTP = otp;
  // Set expiry time (30 minutes from now)
  this.resetPasswordExpires = Date.now() + 30 * 60 * 1000;

  return { otp };
};

User.prototype.compareOTP = async function (otp) {
  return this.resetPasswordOTP === otp;
};

module.exports = User;
