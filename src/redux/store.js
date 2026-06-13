import { configureStore } from "@reduxjs/toolkit";
import profitReducer from "./features/manageProfit";
import expenseReducer from "./features/manageExpense";

export const store = configureStore({
    reducer: {
        profit: profitReducer,
        expense: expenseReducer,
    }
})