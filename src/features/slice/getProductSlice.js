import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  status: false,
  data: [],

  loading: false,
  error: null,
};

export const getProduct = createAsyncThunk(
  "getProduct/fetch",
  async ({ id=1 } = {}, { rejectWithValue }) => {
    try {

      const response = await axios.get(`https://dummyjson.com/products/${id}`);

      return {
        products: response.data,

      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Fetch failed"
      );
    }
  }
);

const getProductSlice = createSlice({
  name: "getProduct",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.status = true;
        state.data = action.payload.products;

      })
      .addCase(getProduct.rejected, (state, action) => {
        state.loading = false;
        state.status = false;
        state.error =
          action.payload || action.error?.message || "Something went wrong";
      });
  },
});

export default getProductSlice.reducer;
