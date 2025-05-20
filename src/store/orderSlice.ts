// store/orderSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  progress: number;
}

interface DeliveryInfo {
  address: string;
  method: string;
  expectedDate: string;
  steps: DeliveryStep[]
}

interface DeliveryStep {
  title: string;
  description: string;
  completed: boolean;
}

interface OrderState {
  orderNumber: string;
  orderDate: string;
  totalPrice: number;
  products: Product[];
  delivery: DeliveryInfo
}

const initialState: OrderState = {
  orderNumber: '',
  orderDate: '',
  totalPrice: 0,
  products: [],

  delivery: {
    address: '',
    method: '',
    expectedDate: '',
    steps: [],
  }
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setOrder(state, action: PayloadAction<OrderState>) {
      return action.payload;
    },
    clearOrder(state) {
      return initialState;
    },
    updateDeliveryStep(state, action: PayloadAction<{ stepIndex: number; completed: boolean }>) {
      const { stepIndex, completed } = action.payload;
      if (state.delivery.steps[stepIndex]) {
        state.delivery.steps[stepIndex].completed = completed;
      }
    }
  },
});

export const { setOrder, clearOrder, updateDeliveryStep } = orderSlice.actions;
export default orderSlice.reducer;
