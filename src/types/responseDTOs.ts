export interface Result<T> {
  isSuccess: boolean;
  message?: string;
  data: T;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface LogOutResponse {
  username: string;
}
