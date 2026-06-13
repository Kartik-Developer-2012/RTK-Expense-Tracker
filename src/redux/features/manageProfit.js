import { createSlice } from "@reduxjs/toolkit";

export const profitSlice = createSlice({
  name: "profit",
  initialState: {
    value: localStorage.getItem("profit")
      ? JSON.parse(localStorage.getItem("profit"))
      : [],
  },
  reducers: {
    addProfit: (state, action) => {
      state.value.push({
        name: action.payload.name,
        amount: action.payload.amount,
      });
      localStorage.setItem("profit", JSON.stringify(state.value));
    },
  },
});

export const { addProfit } = profitSlice.actions;
export default profitSlice.reducer;
