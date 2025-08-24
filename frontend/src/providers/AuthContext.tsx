"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  AuthContextType,
  SignupCredentials,
  User,
  UserCredentials,
} from "@/types/auth.types";
import { authService } from "@/service/auth.service";
import { getAuthToken } from "@/lib/cookies";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { auth } from "@/config/firebase";
import {
  FacebookAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  fetchSignInMethodsForEmail,
} from "firebase/auth";
import {
  FirebaseError,
  getFirebaseErrorMessage,
  AuthError as AuthErrorType,
} from "@/types/error.types";
import { ChangePasswordData } from "@/types/auth.types";

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  signup: async () => {},
  logout: () => {},
  signInWithGoogle: async () => {},
  signInWithFacebook: async () => {},
  changePassword: async (data: ChangePasswordData) => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const router = useRouter();

  const handleSocialSignIn = async (
    provider: GoogleAuthProvider | FacebookAuthProvider
  ) => {
    try {
      if (provider instanceof GoogleAuthProvider) {
        provider.addScope("email");
        provider.addScope("profile");
      } else if (provider instanceof FacebookAuthProvider) {
        provider.addScope("email");
        provider.addScope("public_profile");
      }
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();
      const response = await authService.verifyGoogleToken(idToken);
      setUser(response.data.user);
      setIsAuthenticated(true);
      toast.success("Login successful");
    } catch (error) {
      if (
        (error as FirebaseError).code ===
        "auth/account-exists-with-different-credential"
      ) {
        const email = (error as FirebaseError).customData?.email;
        if (email) {
          try {
            const methods = await fetchSignInMethodsForEmail(auth, email);
            if (methods.length === 0) {
              toast.error(
                "Unable to sign in. Please try using email/password or a different social provider."
              );
              return;
            }

            const providers = methods.map((method) => {
              switch (method) {
                case "google.com":
                  return "Google";
                case "facebook.com":
                  return "Facebook";
                case "password":
                  return "Email/Password";
                default:
                  return method;
              }
            });

            toast.error(
              `This email is already associated with ${providers.join(
                " or "
              )}. Please sign in using that method.`
            );
          } catch (innerError) {
            console.error("Error fetching sign-in methods:", innerError);
            toast.error(getFirebaseErrorMessage(error as FirebaseError));
          }
        } else {
          toast.error(
            "An unexpected error occurred. Please try a different sign-in method."
          );
        }
      } else {
        const authError = error as AuthErrorType;
        toast.error(
          authError.response?.data?.message || "Something went wrong"
        );
      }
    }
  };

  useEffect(() => {
    const validateToken = async () => {
      const token = getAuthToken();
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await authService.getCurrentUser();
        setUser(response.data.user);
        setIsAuthenticated(true);
      } catch (error: unknown) {
        const authError = error as AuthErrorType;
        toast.error(
          authError.response?.data?.message || "Failed to validate token"
        );
      } finally {
        setIsLoading(false);
      }
    };

    validateToken();
  }, []);

  const login = async (credentials: UserCredentials) => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      setUser(response.data.user);
      setIsAuthenticated(true);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (credentials: SignupCredentials) => {
    setIsLoading(true);
    try {
      const response = await authService.signup(credentials);
      if (response.status === "success") {
        toast.success(response.message);
        router.push("/training/signin");
      } else {
        toast.error(response.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const signInWithGoogle = () => handleSocialSignIn(new GoogleAuthProvider());
  const signInWithFacebook = () =>
    handleSocialSignIn(new FacebookAuthProvider());

  const changePassword = async (data: ChangePasswordData) => {
    try {
      const response = await authService.changePassword(data);
      if (response.status === "success") {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      const authError = error as AuthErrorType;
      toast.error(authError.response?.data?.message || "Something went wrong");
    }
  };
  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
    signInWithGoogle,
    signInWithFacebook,
    changePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
