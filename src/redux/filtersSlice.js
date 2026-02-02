import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",
  initialState: {
    location: "",
    form: "",
    equipment: [],
  },
  reducers: {
    changeFilters: (state, action) => {
      state.location = action.payload.location;
      state.form = action.payload.form;
      state.equipment = action.payload.equipment;
    },
  },
});

export const { changeFilters } = filtersSlice.actions;
export const selectFilters = (state) => state.filters;
export const filtersReducer = filtersSlice.reducer;
