import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface RightSidebarState {
  images: string[];
  targetDate: number;
}

const initialState: RightSidebarState = {
  images: [
    "/images/air-sg.jpg",
    "/images/AirPodsPro.jpeg",
    "/images/apple-ipad-air-2024-space-grey-5-800x800.png"
  ],
  targetDate: new Date("2025-06-22T00:00:00").getTime(),
};

const rightSidebarSlice = createSlice({
  name: 'rightSidebar',
  initialState,
  reducers: {
    setTargetDate(state, action: PayloadAction<number>) {
      state.targetDate = action.payload;
    },
    setImages(state, action: PayloadAction<string[]>) {
      state.images = action.payload;
    },
  },
});

export const { setTargetDate, setImages } = rightSidebarSlice.actions;
export default rightSidebarSlice.reducer;
