export const config = {
  weatherApi: {
    key: process.env.NEXT_PUBLIC_WEATHER_API_KEY,
    baseUrl: "https://api.weatherapi.com/v1",
    defaultLocation: "Hong Kong",
    revalidateTime: 1800,
  },
  api: {
    baseUrl:
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1` ||
      "http://localhost:3001/api/v1",
    baseUrlImage: process.env.NEXT_PUBLIC_API_BASE_URL as string,
  },
  firebase: {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  },
} as const;
