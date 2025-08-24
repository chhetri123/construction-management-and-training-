export interface ApiError {
  message: string;
  status: number;
  code?: string;
  errors?: Record<string, string[]>;
}

export interface AuthError {
  message: string;
  code?: string;
  status?: number;
  response?: {
    data?: {
      message?: string;
      errors?: Record<string, string[]>;
    };
  };
}

export interface FirebaseError extends Error {
  code: string;
  name: string;
  customData?: {
    email?: string;
  };
  credential?: {
    providerId: string;
  };
}

export const getFirebaseErrorMessage = (error: FirebaseError): string => {
  switch (error.code) {
    case "auth/account-exists-with-different-credential":
      return `An account already exists with the same email address but different sign-in credentials. Sign in using the provider associated with this email address.`;
    case "auth/popup-blocked":
      return "The sign-in popup was blocked by your browser. Please allow popups for this site.";
    case "auth/popup-closed-by-user":
      return "The sign-in popup was closed before completing the sign-in.";
    case "auth/cancelled-popup-request":
      return "The sign-in operation was cancelled.";
    case "auth/user-disabled":
      return "This account has been disabled. Please contact support.";
    case "auth/user-not-found":
      return "No account found with these credentials.";
    case "auth/invalid-credential":
      return "The provided credentials are invalid or have expired.";
    default:
      return error.message;
  }
};
