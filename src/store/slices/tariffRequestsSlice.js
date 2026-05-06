import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient from "../../api/client";

export const fetchTariffRequests = createAsyncThunk(
  "tariffRequests/fetchTariffRequests",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get("/api/client/request/packages");
      return data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || error?.message);
    }
  },
);

const tariffRequestsSlice = createSlice({
  name: "tariffRequests",
  initialState: {
    data: null,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTariffRequests.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTariffRequests.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchTariffRequests.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default tariffRequestsSlice.reducer;
