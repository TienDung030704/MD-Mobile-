import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./slices/productSlice";
import bannerReducer from "./slices/bannerSlice";
import authReducer from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    banner: bannerReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
