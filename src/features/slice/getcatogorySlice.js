import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  status: false,
  data: [],
  total: 0,
  loading: false,
  error: null,
};

export const getCatogory = createAsyncThunk(
  "getCatogory/fetch",
  async ({ category="smartphones" } = {}, { rejectWithValue }) => {
    try {

      const response = await axios.get(`https://dummyjson.com/products/category-list`);

      return {
        products: response.data,
        total: response.data.length,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Fetch failed"
      );
    }
  }
);

const getCatogorySlice = createSlice({
  name: "getcatogory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCatogory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCatogory.fulfilled, (state, action) => {
        state.loading = false;
        state.status = true;
        state.data = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(getCatogory.rejected, (state, action) => {
        state.loading = false;
        state.status = false;
        state.error =
          action.payload || action.error?.message || "Something went wrong";
      });
  },
});

export default getCatogorySlice.reducer;
