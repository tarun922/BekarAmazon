import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  status: false,
  data: [],
  total: 0,
  loading: false,
  error: null,
};

export const search = createAsyncThunk(
  "search/fetch",
  async ({ search="" } = {}, { rejectWithValue }) => {
    try {

      const response = await axios.get(`https://dummyjson.com/products/search`, {
        params:{q:search}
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

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(search.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(search.fulfilled, (state, action) => {
        state.loading = false;
        state.status = true;
        state.data = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(search.rejected, (state, action) => {
        state.loading = false;
        state.status = false;
        state.error =
          action.payload || action.error?.message || "Something went wrong";
      });
  },
});

export default searchSlice.reducer;
