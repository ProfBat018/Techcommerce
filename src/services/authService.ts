import axios from "axios";
import {
  LoginRequest,
  RegisterRequest,
  ChangeEmailRequest,
  ChangePasswordRequest,
  ChangeUsernameRequest,
  ResetPasswordRequest,
} from "../types/authDTOs";
import {
  AddressResponse,
  LoginResponse,
  LogOutResponse,
  RefreshTokenResponse,
  Result,
} from "../types/responseDTOs";
import {
  CreateAddressRequest,
  DeleteAddressRequest,
  UpdateAddressRequest,
} from "@/types/adressDTOs";
import { log } from "console";

const API_URL = process.env.NEXT_PUBLIC_AUTH_API_URL || "http://localhost:5001";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const login = async (
  credentials: LoginRequest
): Promise<Result<LoginResponse>> => {
  const response = await api.post("/api/v1/Auth/Login", credentials);
  return response.data;
};

export const logout = async (): Promise<Result<LogOutResponse>> => {
  const response = await api.post("/api/v1/Auth/Logout");
  return response.data;
};

export const refreshToken = async (): Promise<Result<RefreshTokenResponse>> => {
  const response = await api.post("/api/v1/Auth/Refresh");
  console.log(response);
  return response.data;
};

export const checkAuth = async (): Promise<{ isAuthenticated: boolean }> => {
  const response = await api.get("/api/v1/Auth/Check");
  return response.data;
};

export const register = async (
  data: RegisterRequest
): Promise<Result<string>> => {
  const response = await api.post("/api/v1/Account/Register", data);
  return response.data;
};

export const verifyEmail = async (token: string): Promise<Result<string>> => {
  const response = await api.get(`/api/v1/Account/Email/Verify?token=${token}`);
  return response.data;
};

export const sendConfirmationEmail = async (): Promise<Result<string>> => {
  const response = await api.post("/api/v1/Account/Email/Confirm");
  return response.data;
};

export const changeEmail = async (
  data: ChangeEmailRequest
): Promise<Result<string>> => {
  const response = await api.post("/api/v1/Account/Email/Change", data);
  return response.data;
};

export const changePassword = async (
  data: ChangePasswordRequest
): Promise<Result<string>> => {
  const response = await api.post("/api/v1/Account/Password/Change", data);
  return response.data;
};

export const resetPassword = async (
  data: ResetPasswordRequest
): Promise<Result<string>> => {
  const response = await api.post("/api/v1/Account/Password/Reset", data);
  return response.data;
};

export const changeUsername = async (
  data: ChangeUsernameRequest
): Promise<Result<string>> => {
  const response = await api.post("/api/v1/Account/Username/Change", data);
  return response.data;
};

export const getProfile = async (): Promise<any> => {
  const response = await api.get("/api/v1/Account/Profile");
  console.log(response.data);
  
  return response.data;
};

export const getAddresses = async (): Promise<Result<AddressResponse[]>> => {
  const response = await api.get("/api/v1/Address/All");

  return response.data;
};

export const addAddress = async (
  data: CreateAddressRequest
): Promise<Result<AddressResponse>> => {
  const response = await api.post("/api/v1/Address/Add", data);
  return response.data;
};

export const updateAddress = async (
  data: UpdateAddressRequest
): Promise<Result<AddressResponse>> => {
  const response = await api.post("/api/v1/Address/Update", data);


  return response.data;
};

export const removeAddress = async (
  data: DeleteAddressRequest
): Promise<Result<AddressResponse>> => {
  const response = await api.delete("/api/v1/Address/Delete", { data });
  console.log(response.data);
  return response.data;
};


export const uploadAvatar = async (formData: FormData): Promise<void> => {
 const response =  await api.post("/api/v1/Account/Image/Change", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
    console.log(response.data);
  return response.data;
};
