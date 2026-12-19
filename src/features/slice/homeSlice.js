import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  status: false,
  data: [],
  total: 0,
  loading: false,
  error: null,
};

export const fetchHome = createAsyncThunk(
  "home/fetch",
  async ({ page = 1, perPage = 50 } = {}, { rejectWithValue }) => {
    try {
      const skip = (page - 1) * perPage;
      const response = await axios.get("https://dummyjson.com/products", {
        params: { limit: perPage, skip },
      });

      return {
        products: response.data.products,
        total: response.data.total,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Fetch failed"
      );
    }
  }
);

const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHome.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHome.fulfilled, (state, action) => {
        state.loading = false;
        state.status = true;
        state.data = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchHome.rejected, (state, action) => {
        state.loading = false;
        state.status = false;
        state.error =
          action.payload || action.error?.message || "Something went wrong";
      });
  },
});

export default homeSlice.reducer;
