export interface RegisterFormData {
  email: string;
  password: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export type TokenType = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
};

export type UserProfile = {
  id: string;
  email: string;
  comfortLevel?: string;
  username: string;
  mode?: string;
  avatar?: string;
  bio?: string;
};

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export interface ResetPasswordPayload {
  password: string;
  token: string;
}
