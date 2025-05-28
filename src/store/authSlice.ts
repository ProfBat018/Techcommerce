import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5293";

interface AuthState {
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  token: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  loading: false,
  error: null,
  token: null,
};

export const loginAsync = createAsyncThunk(
  "auth/login",
  async (credentials: { username: string; password: string }, thunkAPI) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/v1/Auth/Login`,
        credentials,
        { withCredentials: true }
      );
      const token = response.data?.token;
      return token;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "auth.loginFailed"
      );
    }
  }
);

export const registerAsync = createAsyncThunk(
  "auth/register",
  async (
    formData: {
      firstName: string;
      lastName: string;
      email: string;
      password: string;
    },
    thunkAPI
  ) => {
    try {
      const response = await axios.post(`${API_URL}/api/v1/Auth/Register`, formData, {
        withCredentials: true,
      });
      const token = response.data?.token;
      return token;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "auth.registrationFailed"
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload as string;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(registerAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload as string;
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
