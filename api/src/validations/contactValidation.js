const { z } = require("zod");

const contactValidation = z.object({
  body: z.object({
    full_name: z.string({ required_error: "Full Name is required" }),
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
    phone: z.string({ required_error: "Phone number is required" }),
  }),
});

module.exports = { contactValidation };
