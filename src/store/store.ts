import { configureStore } from "@reduxjs/toolkit";
import accountSettingsReducer from "./accountSettingsSlice";
import billingReducer from "./billingSlice";
import cartReducer from "./cartSlice";
import favoriteReducer from "./favoritesSlice";
import categoriesReducer from "./categoriesSlice";
import rightSidebarReducer from "./rightSidebarSlice";
import productsReducer from "./productsSlice";
import authReducer from "./authSlice";
import orderReducer from "./orderSlice";

export const store = configureStore({
  reducer: {
    accountSettings: accountSettingsReducer,
    cart: cartReducer,
    favorites: favoriteReducer,
    billing: billingReducer,
    categories: categoriesReducer,
    rightSidebar: rightSidebarReducer,
    products: productsReducer,
    auth: authReducer,
    order: orderReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
