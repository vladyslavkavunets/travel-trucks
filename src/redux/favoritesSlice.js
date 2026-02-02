import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: JSON.parse(localStorage.getItem("favorites")) || [],
  reducers: {
    toggleFavorite: (state, action) => {
      const camperId = action.payload;
      const index = state.indexOf(camperId);
      if (index === -1) {
        state.push(camperId);
      } else {
        state.splice(index, 1);
      }
      localStorage.setItem("favorites", JSON.stringify(state));
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export const selectFavorites = (state) => state.favorites;
export const favoritesReducer = favoritesSlice.reducer;
