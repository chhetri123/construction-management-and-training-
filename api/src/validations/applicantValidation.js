const { z } = require("zod");

const applicantValidation = z.object({
  body: z.object({
    full_name: z.string({ required_error: "Full Name is required" }),
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
    phone: z.string({ required_error: "Phone number is required" }),
    cv: z.string({ required_error: "Cv is required" }),
  }),
});

module.exports = { applicantValidation };
