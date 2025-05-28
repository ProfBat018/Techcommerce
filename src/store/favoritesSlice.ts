import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

interface FavoritesState {
  items: Product[];
  isLoaded: boolean;
}

const initialState: FavoritesState = {
  items: [],
  isLoaded: false,
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<Product>) {
      const exists = state.items.find(item => item.id === action.payload.id);
      if (!exists) state.items.push(action.payload);
    },
    removeFavorite(state, action: PayloadAction<number>) {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    loadFavorites(state, action: PayloadAction<Product[]>) {
      state.items = action.payload;
      state.isLoaded = true;
    },
    addToFavoritesStorage(state, action: PayloadAction<Product[]>) {
      localStorage.setItem("favorites", JSON.stringify(action.payload));
    }
    
  },
});

export const { addFavorite, removeFavorite, loadFavorites, addToFavoritesStorage } = favoritesSlice.actions;
export const selectFavorites = (state: RootState) => state.favorites.items;
export const selectFavoritesLoaded = (state: RootState) => state.favorites.isLoaded;
export default favoritesSlice.reducer;
