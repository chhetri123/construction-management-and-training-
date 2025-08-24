import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { config } from "./env";
const app = initializeApp(config.firebase);
export const auth = getAuth(app);
export default app;
