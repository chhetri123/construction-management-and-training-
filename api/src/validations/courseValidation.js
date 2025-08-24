const { z } = require("zod");

const courseValidation = z.object({
  body: z.object({
    title: z
      .string({ required_error: "Title is required" })
      .min(2, "Title must be at least 2 characters long"),
    code: z
      .string({ required_error: "Code is required" })
      .min(2, "Code must be at least 2 characters long"),
    language: z.array(z.string({ required_error: "Language is required" })),

    overview: z
      .string({ required_error: "Overview is required" })
      .min(10, "overview must be at least 10 characters long"),

    price: z.number({ required_error: "Price is required" }).min(),

    isCertificateProvided: z.boolean({
      required_error: "Residential status is required",
    }),
    benefits: z
      .string({ required_error: "Benefits is required" })
      .min(6, "Benefits must be at least 6 characters long"),
  }),
});

const editCourseValidation = z.object({
  body: z.object({
    title: z
      .string()
      .min(2, "Title must be at least 2 characters long")
      .optional(),
    code: z
      .string()
      .min(2, "Code must be at least 2 characters long")
      .optional(),
    language: z.array(z.string({ required_error: "Language is required" })),

    overview: z
      .string()
      .min(10, "overview must be at least 10 characters long")
      .optional(),

    description: z
      .string()
      .min(10, "Description must be at least 10 characters long")
      .optional(),

    price: z.number().min().optional(),

    isCertificateProvided: z.boolean().optional(),
    benefits: z
      .string()
      .min(6, "Benefits must be at least 6 characters long")
      .optional(),
  }),
});

const deleteCourseValidation = z.object({
  params: z.object({
    id: z
      .string()
      .length(24, "Invalid course ID format")
      .regex(/^[a-fA-F0-9]+$/, "Course ID must be a valid hex string"),
  }),
});

module.exports = {
  courseValidation,
  editCourseValidation,
  deleteCourseValidation,
};
