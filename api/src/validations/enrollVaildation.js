const { z } = require("zod");

const enrollValidation = z.object({
  query: z.object({
    scheduleId: z.string({
      required_error: "Provide the Schedule.",
    }),
  }),
});

module.exports = enrollValidation;
