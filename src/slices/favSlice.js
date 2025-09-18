import { createSlice } from "@reduxjs/toolkit";

const favSlice = createSlice({
  name: "favourites",
  initialState: [],
  reducers: {
    addToFav: (state, action) => {
      if (!state.find((item) => item.id === action.payload.id)) {
        state.push(action.payload);
      }
    },
    removeFromFav: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addToFav, removeFromFav } = favSlice.actions;
export default favSlice.reducer;
