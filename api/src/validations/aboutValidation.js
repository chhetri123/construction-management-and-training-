const {z}=require("zod")

const BannerSchema = z.object({
  title: z.string().min(1, "Banner title is required"),
  description: z.string().min(1, "Banner description is required"),
  bannerImage: z.string().nullable().optional(), // String (file path) or null
});

const aboutValidation =z.object({
  about: z.object({
    aboutTitle: z.string().min(1, "About title is required"),
    aboutDescription: z.string().min(1, "About description is required"),
    aboutImage: z.string().nullable().optional(), // String (file path) or null
  }),
  mission: z.object({
    description: z.string().min(1, "Mission description is required"),
  }),
  banners: z.array(BannerSchema).min(1, "At least one banner is required"),
});


const updateAboutVAlidation = z
  .object({
    about: z
      .object({
        aboutTitle: z.string().min(1, "About title is required").optional(),
        aboutDescription: z.string().min(1, "About description is required").optional(),
        aboutImage: z.string().nullable().optional(),
      })
      .optional(),
    mission: z
      .object({
        description: z.string().min(1, "Mission description is required").optional(),
      })
      .optional(),
    banners: z.array(BannerSchema).min(1, "At least one banner is required").optional(),
  })
  .refine(
    (data) => data.about || data.mission || data.banners,
    { message: "At least one field (about, mission, or banners) must be provided for update" }
  );


module.exports={aboutValidation,updateAboutVAlidation}