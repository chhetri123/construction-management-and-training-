const { z } = require("zod");

const scheduleValidation = z.object({
  body: z.object({
    start_date: z
      .string({ required_error: "Start Date is required" })
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "Invalid date format. Use YYYY-MM-DD",
      }),
    end_date: z
      .string({ required_error: "End Date is required" })
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "Invalid date format. Use YYYY-MM-DD",
      }),
    time: z.string({ required_error: "Time is required" }),
    capacity: z
      .number({ required_error: "Capacity is required" })
      .min(1, "Minium capacity must be one"),
    language: z.string({ required_error: "Language is required" }),
    course: z.string({ required_error: "Course Id is required" }),
  }),
});

const editScheduleValidation = z.object({
  body: z.object({
    start_date: z
      .string()
      .datetime({ message: "Invalid start date format" })
      .optional(),

    time: z.string().min(1, "Time is required").optional(),

    capacity: z
      .number({ invalid_type_error: "Capacity must be a number" })
      .min(1, "Capacity must be at least 1")
      .optional(),

    course: z.string().length(24, "Invalid course ID").optional(),

    language: z.string().min(2, "Language is too short").optional(),

    tutor: z.string().length(24, "Invalid tutor ID").optional(),
  }),
});

const deleteScheduleValidation = z.object({
  params: z.object({
    id: z
      .string()
      .length(24, "Invalid schedule ID format")
      .regex(/^[a-fA-F0-9]+$/, "Schedule ID must be a valid hex string"),
  }),
});

module.exports = {
  scheduleValidation,
  editScheduleValidation,
  deleteScheduleValidation,
};
