const { z } = require("zod");

const signupValidate = z.object({
  body: z
    .object({
      first_name: z
        .string({ required_error: "First Name is required" })
        .min(2, "First Name must be at least 2 characters long"),

      last_name: z
        .string({ required_error: "Last Name is required" })
        .min(2, "Last Name must be at least 2 characters long"),

      email: z
        .string({ required_error: "Email is required" })
        .email("Invalid email format"),

      password: z
        .string({ required_error: "Password is required" })
        .min(8, "Password must be at least 8 characters long"),

      confirmPassword: z
        .string({ required_error: "Confirm Password is required" }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords do not match",
      path: ["confirmPassword"], // show error under confirmPassword field
    }),
});


const loginValidate = z.object({
  body: z
    .object({
        email: z
        .string({ required_error: "Email is required" })
        .email("Invalid email format"),

      password: z
        .string({ required_error: "Password is required" })
        .min(8, "Password must be at least 8 characters long"),})
});

module.exports = { signupValidate, loginValidate};
