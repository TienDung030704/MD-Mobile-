import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./slices/productSlice";
import bannerReducer from "./slices/bannerSlice";
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";
import orderReducer from "./slices/orderSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    banner: bannerReducer,
    auth: authReducer,
    cart: cartReducer,
    order: orderReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
