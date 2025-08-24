const { z } = require("zod");

const quotaValidation = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
    projectType: z
      .array(z.string())
      .min(1, "At least one project type must be selected")
      .refine((types) => types.every((type) => type.trim().length > 0), {
        message: "Project types cannot be empty strings",
      }),
    estimatedBudget: z
      .number({ required_error: "Estimated budget is required" })
      .min(0, "Budget must be a positive number"),
    details: z
      .string({ required_error: "Project details are required" })
      .min(10, "Details must be at least 10 characters long")
      .max(1000, "Details must not exceed 1000 characters"),
    companyName: z
      .string({ required_error: "Company name is required" })
      .min(2, "Company name must be at least 2 characters long")
      .max(100, "Company name must not exceed 100 characters"),
    companyLocation: z
      .string({ required_error: "Company location is required" })
      .min(2, "Company location must be at least 2 characters long")
      .max(200, "Company location must not exceed 200 characters"),
    companyPhone: z
      .string({ required_error: "Company phone is required" })
      .min(8, "Company phone must be at least 8 characters long")
      .max(15, "Company phone must not exceed 15 characters"),
    companyEmail: z
      .string({ required_error: "Company email is required" })
      .email("Invalid company email format"),
    fullName: z
      .string({ required_error: "Full name is required" })
      .min(2, "Full name must be at least 2 characters long")
      .max(100, "Full name must not exceed 100 characters"),
    location: z
      .string({ required_error: "Location is required" })
      .min(2, "Location must be at least 2 characters long"),
    phoneNumber: z
      .string({ required_error: "Phone number is required" })
      .min(8, "Phone number must be at least 8 characters long")
      .max(15, "Phone number must not exceed 15 characters")
      .refine(
        (phone) => /^\d+$/.test(phone),
        "Phone number must contain only digits"
      ),
    countryCode: z
      .string({ required_error: "Country code is required" })
      .regex(/^\+\d{1,4}$/, "Invalid country code format (e.g., +65)"),
    startDate: z
      .string({ required_error: "Start date is required" })
      .refine((date) => !isNaN(Date.parse(date)), "Invalid date format"),
  }),
});

const quotaDocumentValidation = z.object({
  files: z.object({
    documents: z
      .array(
        z.object({
          fieldname: z.string(),
          originalname: z.string(),
          encoding: z.string(),
          mimetype: z
            .string()
            .refine(
              (mime) =>
                ["application/pdf", "image/jpeg", "image/png"].includes(mime),
              "Only PDF, JPEG, and PNG files are allowed"
            ),
          size: z
            .number()
            .max(5 * 1024 * 1024, "File size must not exceed 5MB"),
        })
      )
      .optional(),
  }),
});

module.exports = {
  quotaValidation,
  quotaDocumentValidation,
};
