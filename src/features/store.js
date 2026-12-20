import { configureStore } from "@reduxjs/toolkit";
import homeReducer from "./slice/homeSlice"
import searchReducer from "./slice/searchSlice"
import getCatogoryReducer from "./slice/getcatogorySlice"
import catogoryReducer from "./slice/catogorySlice"
import getProductReducer from "./slice/getProductSlice"
export const store = configureStore({
  reducer: {
    home: homeReducer,
    search: searchReducer,
    getC: getCatogoryReducer,
    catogory: catogoryReducer,
    getProduct:getProductReducer

  },

});
