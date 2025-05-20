export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  confirmPassword: string;
  email: string;
}

export interface ChangeEmailRequest {
  id: string;
  newEmail: string;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface ChangeUsernameRequest {
  newUsername: string;
}

export interface ResetPasswordRequest {
  id: string;
}
