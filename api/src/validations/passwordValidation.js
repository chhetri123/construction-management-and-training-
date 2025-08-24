const { z } = require("zod");

const forgotPasswordValidation = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
  }),
});

const resetPasswordValidation = z.object({
  body: z
    .object({
      password: z
        .string({ required_error: "Password is required" })
        .min(6, "Password must be at least 6 characters long")
        .regex(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
          "Password must contain at least one uppercase letter, one lowercase letter, and one number"
        ),
      confirmPassword: z.string({
        required_error: "Confirm password is required",
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords don't match",
      path: ["confirmPassword"],
    }),
});

const verifyOTPValidation = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
    otp: z
      .string({ required_error: "OTP is required" })
      .length(6, "OTP must be 6 digits")
      .regex(/^\d+$/, "OTP must contain only numbers"),
  }),
});
const verifyEmailValidation = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
  }),
});

module.exports = {
  forgotPasswordValidation,
  resetPasswordValidation,
  verifyOTPValidation,
  verifyEmailValidation,
};
