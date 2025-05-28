import axios from "axios";
import {
  CreateCardRequest,
  DeleteCardRequest,
  SetAsPrimaryRequest,
  UpdateCardRequest,
} from "@/types/billingDTOs";
import { CardResponse, Result } from "@/types/responseDTOs";

// Конфигурация API
const BILLING_API_URL =
  process.env.NEXT_PUBLIC_AUTH_API_URL || "http://localhost:5002";

const api = axios.create({
  baseURL: BILLING_API_URL,
  withCredentials: true,
});

export const getCards = async (): Promise<CardResponse[]> => {
  const res = await api.get("/api/v1/Card/All");
  console.log(res.data);

  return res.data.data;
};

export const addCard = async (
  data: CreateCardRequest
): Promise<Result<CardResponse>> => {
  const res = await api.post("/api/v1/Card/Add", data);
  console.log(res.data);

  return res.data;
};

export const deleteCard = async (
  data: DeleteCardRequest
): Promise<Result<CardResponse>> => {
  const res = await api.delete("/api/v1/Card", { data });

  console.log(res);

  return res.data;
};

export const setAsPrimary = async (
  data: SetAsPrimaryRequest
): Promise<Result<CardResponse>> => {
  const res = await api.post("/api/v1/Card/SetAsPrimary", data);
  return res.data;
};
