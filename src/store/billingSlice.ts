// billingSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CardData {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  firstName: string;
  lastName: string;
  isDefault?: boolean;
}

interface BillingState {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  firstName: string;
  lastName: string;
  isEditing: boolean;
  isCvvFocused: boolean;
  isDefault: boolean;
  errors: { [key: string]: string };
  cards: CardData[];
}

const LOCAL_STORAGE_KEY = "cardData";

const initialState: BillingState = {
  cardNumber: "",
  expiryMonth: "",
  expiryYear: "",
  cvv: "",
  firstName: "",
  lastName: "",
  isEditing: false,
  isCvvFocused: false,
  isDefault: false, // 👈 добавь это
  errors: {},
  cards: [],
};

const billingSlice = createSlice({
  name: "billing",
  initialState,
  reducers: {
    setCardNumber: (state, action: PayloadAction<string>) => {
      state.cardNumber = action.payload;
    },
    setExpiryMonth: (state, action: PayloadAction<string>) => {
      state.expiryMonth = action.payload;
    },
    setExpiryYear: (state, action: PayloadAction<string>) => {
      state.expiryYear = action.payload;
    },
    setCvv: (state, action: PayloadAction<string>) => {
      state.cvv = action.payload;
    },
    setFirstName: (state, action: PayloadAction<string>) => {
      state.firstName = action.payload;
    },
    setLastName: (state, action: PayloadAction<string>) => {
      state.lastName = action.payload;
    },
    setIsEditing: (state, action: PayloadAction<boolean>) => {
      state.isEditing = action.payload;
    },
    setIsCvvFocused: (state, action: PayloadAction<boolean>) => {
      state.isCvvFocused = action.payload;
    },
    setErrors: (state, action: PayloadAction<{ [key: string]: string }>) => {
      state.errors = action.payload;
    },
    addCard: (state, action: PayloadAction<CardData>) => {
      state.cards.push(action.payload);
      localStorage.setItem("billingCards", JSON.stringify(state.cards));
    },
    setIsDefault: (state, action: PayloadAction<boolean>) => {
      state.isDefault = action.payload;
    },

    setCardsFromStorage: (state, action: PayloadAction<CardData[]>) => {
      state.cards = action.payload;
    },
    clearBillingData: (state) => {
      state.cardNumber = "";
      state.expiryMonth = "";
      state.expiryYear = "";
      state.cvv = "";
      state.firstName = "";
      state.lastName = "";
      state.errors = {};
      state.isEditing = false;
      state.isCvvFocused = false;

      localStorage.removeItem(LOCAL_STORAGE_KEY);
    },
    setPrimaryCard: (state, action: PayloadAction<number>) => {
      state.cards = state.cards.map((card, index) => ({
        ...card,
        isPrimary: index === action.payload,
      }));
      localStorage.setItem("billingCards", JSON.stringify(state.cards));
    },
  },
});

export const {
  setCardNumber,
  setExpiryMonth,
  setExpiryYear,
  setCvv,
  setFirstName,
  setLastName,
  setIsEditing,
  setIsCvvFocused,
  setErrors,
  addCard,
  setIsDefault,
  setCardsFromStorage,
  setPrimaryCard,
  clearBillingData,
} = billingSlice.actions;

export default billingSlice.reducer;
