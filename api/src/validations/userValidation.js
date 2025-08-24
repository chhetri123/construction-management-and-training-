const { z } = require("zod");

const studentValidation = z.object({
  body: z.object({
    legal_name: z
      .string({ required_error: "Full Name is required" })
      .min(2, "Full Name must be at least 2 char long."),
    phone_code: z.string().optional(),
    phone_no: z
      .string({ required_error: "Phone number is required." })
      .min(7, "Phone number must be at least 7 char long")
      .refine((s) => !s.includes(" "), "No Spaces!"),
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
    gender: z.enum(["male", "female"]),
    residential_status: z.enum(["resident", "non-resident"]),
    current_address: z.object({
      country: z
        .string({ required_error: "Country is required field" })
        .min(2, "Min 2 char is required."),
      state: z
        .string({ required_error: "State is required field" })
        .min(2, "Min 2 char is required."),
      street_address: z.string({
        required_error: "Street address is required.",
      }),
    }),
    role: z.enum(["tutor", "student", "worker"]),
  }),
});

const editStudentValidation = z.object({
  body: z.object({
    full_name: z
      .string()
      .min(6, "Full Name must be at least 4 char long.")
      .optional(),
    phone_code: z.string().optional(),
    phone_no: z
      .string()
      .min(7, "Phone number must be at least 7 char long")
      .refine((s) => !s.includes(" "), "No Spaces!")
      .optional(),
    email: z.string().email("Invalid email format").optional(),
    gender: z.enum(["male", "female"]).optional(),
    residential_status: z.enum(["resident", "non-resident"]).optional(),
    current_address: z
      .object({
        country: z.string().min(2, "Min 2 char is required.").optional(),
        state: z.string().min(2, "Min 2 char is required.").optional(),
        street_address: z.string().optional(),
      })
      .optional(),
    role: z.enum(["tutor", "student", "worker"]).optional(),
  }),
});

const deleteStudentValidation = z.object({
  params: z.object({
    id: z
      .string()
      .length(24, "Invalid student ID format")
      .regex(/^[a-fA-F0-9]+$/, "Student ID must be a valid hex string"),
  }),
});

const tutorValidation = z.object({
  body: z.object({
    legal_name: z
      .string({ required_error: "Full Name is required" })
      .min(2, "Full Name must be at least 2 char long."),
    language: z.enum(["english", "chinese"]),
    phone_no: z
      .string({ required_error: "Phone number is required." })
      .min(7, "Phone number must be at least 7 char long")
      .refine((s) => !s.includes(" "), "No Spaces!"),
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email format"),
    gender: z.enum(["male", "female"]),
    residential_status: z.enum(["resident", "non-resident"]),
    current_address: z.object({
      country: z
        .string({ required_error: "Country is required field" })
        .min(2, "Min 2 char is required."),
      state: z
        .string({ required_error: "State is required field" })
        .min(2, "Min 2 char is required."),
      street_address: z.string({
        required_error: "Street address is required.",
      }),
    }),

    role: z.enum(["tutor", "student", "worker"]),
  }),
});

const editTutorValidation = z.object({
  body: z.object({
    full_name: z
      .string()
      .min(6, "Full Name must be at least 4 char long.")
      .optional(),
    phone_code: z.string().min(1).optional(),
    phone_no: z
      .string()
      .min(7, "Phone number must be at least 7 char long")
      .refine((s) => !s.includes(" "), "No Spaces!")
      .optional(),
    language: z.enum(["english", "chinese"]).optional(),
    email: z.string().email("Invalid email format").optional(),
    gender: z.enum(["male", "female"]).optional(),
    residential_status: z.enum(["resident", "non-resident"]).optional(),
    current_address: z
      .object({
        country: z.string().min(2, "Min 2 char is required.").optional(),
        state: z.string().min(2, "Min 2 char is required.").optional(),
        street_address: z.string().optional(),
      })
      .optional(),
    role: z.enum(["tutor", "student", "worker"]).optional(),
  }),
});

const deleteTutorValidation = z.object({
  params: z.object({
    id: z
      .string()
      .length(24, "Invalid Tutor ID format")
      .regex(/^[a-fA-F0-9]+$/, "Tutor ID must be a valid hex string"),
  }),
});

const changePasswordValidation = z.object({
  body: z.object({
    new_password: z
      .string({ required_error: "New Password is required" })
      .min(6, "Full Name must be at least 4 char long."),
    old_password: z
      .string({ required_error: "New Password is required" })
      .min(6, "Full Name must be at least 4 char long."),
  }),
});

module.exports = {
  studentValidation,
  editStudentValidation,
  deleteStudentValidation,
  tutorValidation,
  editTutorValidation,
  deleteTutorValidation,
  changePasswordValidation,
};
