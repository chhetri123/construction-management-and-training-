const {z}= require("zod")

const testimonialValidation = z.object({
  body:
    z.object({
      name: z
        .string({ required_error: "Name is required" })
        .min(2, "Name must be at least 2 characters long"),
      position: z
        .string({ required_error: "Position is required" })
        .min(2, "Position must be at least 2 characters long"),
      description: z
        .string({ required_error: "Description is required" })
        .min(2, "Description must be at least 2 characters long"),
    })
  ,
});

const updateTestimonialValidation= z.object({
    body:z.object({
        name:z.string().optional(),
        postion:z.string().optional(),
        description:z.string().optional(),
        image:z.string().optional(),

    })
})

module.exports= {testimonialValidation,updateTestimonialValidation}