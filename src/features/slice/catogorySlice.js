import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  status: false,
  data: [],
  total: 0,
  loading: false,
  error: null,
};

export const fetchCatogory = createAsyncThunk(
  "catogory/fetch",
  async ({ category="smartphones" } = {}, { rejectWithValue }) => {
    try {

      const response = await axios.get(`https://dummyjson.com/products/category/${category}`);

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

const catogorySlice = createSlice({
  name: "catogory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatogory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCatogory.fulfilled, (state, action) => {
        state.loading = false;
        state.status = true;
        state.data = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchCatogory.rejected, (state, action) => {
        state.loading = false;
        state.status = false;
        state.error =
          action.payload || action.error?.message || "Something went wrong";
      });
  },
});

export default catogorySlice.reducer;
