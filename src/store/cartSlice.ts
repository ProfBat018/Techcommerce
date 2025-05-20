// store/cartSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  totalPrice: number;
  isLoaded: boolean;
}

const initialState: CartState = {
  items: [],
  totalPrice: 0,
  isLoaded: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const existing = state.items.find(i => i.product.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product: action.payload, quantity: 1 });
      }
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter(i => i.product.id !== action.payload);
    },
    updateQuantity(state, action: PayloadAction<{ id: number; quantity: number }>) {
      const item = state.items.find(i => i.product.id === action.payload.id);
      if (item) item.quantity = action.payload.quantity;
    },
    calculateTotal(state) {
      state.totalPrice = state.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    },
    loadFromStorage(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
      state.isLoaded = true;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  calculateTotal,
  loadFromStorage,
} = cartSlice.actions;

export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectTotalPrice = (state: { cart: CartState }) => state.cart.totalPrice;
export const selectIsCartLoaded = (state: { cart: CartState }) => state.cart.isLoaded;

export default cartSlice.reducer;
