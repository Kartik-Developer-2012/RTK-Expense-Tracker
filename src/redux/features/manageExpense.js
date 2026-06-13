import { createSlice } from "@reduxjs/toolkit";

export const expenseSlice = createSlice({
  name: "expense",
  initialState: {
    value: localStorage.getItem("expense")
      ? JSON.parse(localStorage.getItem("expense"))
      : [],
  },
  reducers: {
    addExpense: (state, action) => {
      state.value.push({
        name: action.payload.name,
        amount: action.payload.amount,
      });
      localStorage.setItem("expense", JSON.stringify(state.value));
    },
  },
});

export const { addExpense } = expenseSlice.actions;
export default expenseSlice.reducer;
