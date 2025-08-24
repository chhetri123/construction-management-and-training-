const { z } = require("zod");

const homepageValidation = z.object({
  banner: z.array(
    z.object({
      bannerTitle: z.string().min(1),
      bannerDescription: z.string().min(1),
      bannerImage: z.string().min(1), // assuming it's a string filename or URL
    })
  ),
  about: z.object({
    aboutTitle: z.string().min(2),
    aboutDescription: z.string().min(1),
    aboutImage: z.string().min(1), // same here
  }),
  clients: z.array(z.string().min(1)).optional(),
});

const updateHomePageValidation = z.object({
  body: z.object({
    banner: z
      .array(
        z.object({
          bannerImage: z.string().url().optional(),
          bannerTitle: z.string().min(2).optional(),
          bannerDescription: z.string().min(5).optional(),
        })
      )
      .optional(),

    clients: z.array(z.string().url()).optional(),

    about: z
      .object({
        aboutTitle: z.string().min(2).optional(),
        aboutDescription: z.string().min(5).optional(),
        aboutImage: z.string().url().optional(),
      })
      .optional(),
  }),
});

module.exports = { homepageValidation, updateHomePageValidation };
