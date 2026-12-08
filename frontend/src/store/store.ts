import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./slices/productSlice";
import bannerReducer from "./slices/bannerSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    banner: bannerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
