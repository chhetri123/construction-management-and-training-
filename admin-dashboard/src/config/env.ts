export const config = {
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
    imageUrl: process.env.NEXT_PUBLIC_IMAGE_URL,
  },
  tinyApiKey: process.env.NEXT_PUBLIC_TINY_API_KEY,
} as const;
