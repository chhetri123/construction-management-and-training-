const { z } = require("zod");

const bookmarkValidation = z.object({
  body: z.object({
    courseId: z
      .string({ required_error: "Course ID is required" })
      .regex(/^[0-9a-fA-F]{24}$/, {
        message: "Course ID must be a valid MongoDB ObjectId",
      }),
  }),
});

module.exports = {
  bookmarkValidation,
};
