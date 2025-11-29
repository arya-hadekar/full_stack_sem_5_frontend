import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import * as SecureStore from "expo-secure-store";

const BASE_URL = "http://192.168.1.3:9099";


export interface UserState {
  user: any | null;
  authChecked: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  authChecked: false,
  loading: false,
  error: null,
};


export const loadUserFromStorage = createAsyncThunk(
  "user/loadFromStorage",
  async (_, { rejectWithValue }) => {
    try {
      const stored = await SecureStore.getItemAsync("user");
      if (!stored) return null; // no user
      return JSON.parse(stored);
    } catch (err: any) {
      return rejectWithValue("Failed to load user");
    }
  }
);

// LOGIN (same functionality as your login() in context)
export const loginUser = createAsyncThunk<
  any,
  { email: string; password: string },
  { rejectValue: string }
>("user/login", async ({ email, password }, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${BASE_URL}/users/sign-in`, {
      email,
      password,
    });

    await SecureStore.setItemAsync("user", JSON.stringify(response.data));
    return response.data;
  } catch (error: any) {
  console.log("LOGIN ERROR MESSAGE:", error.message);
  console.log("LOGIN ERROR FULL:", JSON.stringify(error, null, 2));

  // Show real backend message if available
  if (error.response?.data) {
    return rejectWithValue(error.response.data);
  }

  return rejectWithValue("NETWORK_ERROR");
}
});


export const registerUser = createAsyncThunk<
  any,
  any,
  { rejectValue: string }
>("user/register", async (data, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${BASE_URL}/users`, data);
    return response.data; // do NOT auto-login
  } catch (error: any) {
    return rejectWithValue("Registration failed");
  }
});

// LOGOUT
export const logoutUser = createAsyncThunk("user/logout", async () => {
  await SecureStore.deleteItemAsync("user");
  return null;
});


const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // if you ever want manual setting
    setUserDirect: (state, action: PayloadAction<any | null>) => {
      state.user = action.payload;
      state.authChecked = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // Load user
      .addCase(loadUserFromStorage.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadUserFromStorage.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload; // user or null
        state.authChecked = true;
      })
      .addCase(loadUserFromStorage.rejected, (state) => {
        state.loading = false;
        state.authChecked = true;
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.authChecked = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.authChecked = true;
      });
  },
});


export const selectUser = (state: any) => state.user.user;
export const selectAuthChecked = (state: any) => state.user.authChecked;
export const selectUserError = (state: any) => state.user.error;
export const selectUserLoading = (state: any) => state.user.loading;

// EXPORT REDUCER
export default userSlice.reducer;

// OPTIONAL manual setter
export const { setUserDirect } = userSlice.actions;
