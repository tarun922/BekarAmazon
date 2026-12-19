import { configureStore } from "@reduxjs/toolkit";
import homeReducer from "./slice/homeSlice"
import searchReducer from "./slice/searchSlice"
import getCatogoryReducer from "./slice/getcatogorySlice"
import catogoryReducer from "./slice/catogorySlice"
export const store = configureStore({
  reducer: {
    home: homeReducer,
    search: searchReducer,
    getC: getCatogoryReducer,
    catogory:catogoryReducer

  },

});
