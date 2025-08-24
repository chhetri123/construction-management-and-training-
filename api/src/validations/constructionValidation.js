const { z } = require("zod");

const potentialValidation = z.object({
  body: z.object({
    full_name: z
      .string({ required_error: "Full name is required" })
      .min(2, "Full name must be at least 2 characters long"),
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
    home_number: z
      .string({ required_error: "Phone number is required" })
      .min(10, "Phone number must be at least 10 characters long"),
    birth_date: z.string({ required_error: "Birth date is required" }),
    gender: z.enum(["male","female"]),
    current_address: z.object({
      country: z.string({ required_error: "Country is required" }),
      state: z.string({ required_error: "State is required" }),
      street: z.string({ required_error: "Street is required" }),
    }),
    permanent_address: z.object({
      country: z.string({ required_error: "Country is required" }),
      state: z.string({ required_error: "State is required" }),
      street: z.string({ required_error: "Street is required" }),
    }),
    worker_role: z.string({ required_error: "Worker role is required" }),
    experience_years: z
      .number({ required_error: "Experience years is required" })
      .min(0, "Experience years cannot be negative"),

    language: z.string({ required_error: "Language is required" }),
    prefferred_work_type: z.enum(["temporary", "part-time", "full-time"], {
      required_error: "Preferred work type is required",
    }),
    hongkong_id_number: z.string({
      required_error: "Hong Kong ID number is required",
    }),
    passport_number: z.string({
      required_error: "Passport number is required",
    }),
      type:z.string().default("potential")
  }),
});

const currentValidation = z.object({
  body: z.object({
    full_name: z
      .string({ required_error: "Full name is required" })
      .min(2, "Full name must be at least 2 characters long"),
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
    home_number: z
      .string({ required_error: "Home number is required" })
      .min(7, "Phone number must be at least 7 characters long"),
    emergency_number: z
      .string({ required_error: "Emergency number is required" })
      .min(7, "Phone number must be at least 7 characters long"),
    bm_code: z.string({ required_error: "BM code is required" }),
    annual_leave: z
      .number({ required_error: "Annual leave is required" })
      .min(0, "Annual leave cannot be negative"),
    birth_date: z.string({ required_error: "Birth date is required" }),
    gender: z.enum(["male", "female"], {
      required_error: "Gender is required",
    }),
    current_address: z.object({
      country: z.string({ required_error: "Country is required" }),
      state: z.string({ required_error: "State is required" }),
      street: z.string({ required_error: "Street is required" }),
    }),
    worker_role: z.string({ required_error: "Worker role is required" }),
    experience_years: z
      .number({ required_error: "Experience years is required" })
      .min(0, "Experience years cannot be negative"),

    language: z.string({ required_error: "Language is required" }),
    prefferred_work_type: z.enum(["temporary", "part-time", "full-time"], {
      required_error: "Preferred work type is required",
    }),
    hongkong_id_number: z.string({
      required_error: "Hong Kong ID number is required",
    }),
    passport_number: z.string({
      required_error: "Passport number is required",
    }),
    type:z.string().default("current")
  }),
});

module.exports = {
  potentialValidation,
  currentValidation,
};
