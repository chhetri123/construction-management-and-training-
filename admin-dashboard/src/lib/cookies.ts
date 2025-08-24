import Cookies from "js-cookie";

const TOKEN_KEY = "admin_access_token";

export const setAuthToken = (token: string): void => {
  // Store the token as a cookie that expires in 7 days
  Cookies.set(TOKEN_KEY, token, { expires: 7, path: "/" });
};

export const getAuthToken = (): string | undefined => {
  return Cookies.get(TOKEN_KEY);
};

export const removeAuthToken = (): void => {
  Cookies.remove(TOKEN_KEY, { path: "/" });
};
