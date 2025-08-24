const { z } = require("zod");

const kycValidation = z.object({
  body: z.object({
    legal_name: z
      .string({ required_error: "Legal name is required" })
      .min(5, "Legal name must be at least 5 characters long"),
    birth_date: z
      .string({ required_error: "Birth date is required" })
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "Invalid date format. Use YYYY-MM-DD",
      }),
    birth_place: z
      .string({ required_error: "Birth place is required" })
      .min(3, "Birth place must be at least 3 characters long"),

    gender: z
      .string({ required_error: "Gender is required" })
      .min(4, "Gender must be at least 4 characters long"),

    nationality: z
      .string({ required_error: "Nationality is required" })
      .min(5, "Nationality must be at least 5 characters long"),

    residential_status: z
      .string({ required_error: "Residential status is required" })
      .min(5, "Residential status must be at least 5 characters long"),

    current_address: z.object({
      country: z.string({ required_error: "Country is required" }),
      state: z.string({ required_error: "State is required" }),
      street_address: z.string({
        required_error: "Street address is required",
      }),
      street_name: z.string({
        required_error: "Street name is required",
      }),
      room: z.string({ required_error: "Room is required" }),
      flat: z.string({ required_error: "Flat is required" }),
      block: z.string({ required_error: "Block is required" }),
      building_name: z.string({ required_error: "Building name is required" }),
      district: z.string({ required_error: "District is required" }),
      territory: z.string({ required_error: "Territory is required" }),
    }),
    hongkong_id: z
      .string({ required_error: "Hong Kong ID is required" })
      .min(5, "Hong Kong ID must be at least 5 characters long"),

    passport_number: z
      .string({ required_error: "Passport number is required" })
      .min(5, "Passport number must be at least 5 characters long"),

    phone_no: z
      .string({ required_error: "Phone number is required" })
      .min(5, "Phone number must be at least 5 characters long"),

    emergency_no: z.string().optional(),
    home_no: z.string().optional(),
    phone_code: z
      .string({ required_error: "Phone code is required" })
      .min(1, "Phone code is required"),

    passport_doc: z.string({ required_error: "Passport Document is required" }),

    proof_address_doc: z.string({
      required_error: "Proof of address is required",
    }),

    passport_profile: z.string({
      required_error: "Password Size profile is required",
    }),

    permanent_address: z.object({
      country: z.string({ required_error: "Country is required" }),
      state: z.string({ required_error: "State is required" }),
      street_address: z.string({
        required_error: "Street address is required",
      }),
      street_name: z.string({
        required_error: "Street name is required",
      }),
      room: z.string({ required_error: "Room is required" }),
      flat: z.string({ required_error: "Flat is required" }),
      block: z.string({ required_error: "Block is required" }),
      building_name: z.string({ required_error: "Building name is required" }),
      district: z.string({ required_error: "District is required" }),
      territory: z.string({ required_error: "Territory is required" }),
    }),
  }),
});

module.exports = { kycValidation };
