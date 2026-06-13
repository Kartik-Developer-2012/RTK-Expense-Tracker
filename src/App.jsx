import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addExpense } from "./redux/features/manageExpense";
import { addProfit } from "./redux/features/manageProfit";

const App = () => {
  const dispatch = useDispatch();
  const [expenseText, setExpenseText] = useState(0);
  const [expenseName, setExpenseName] = useState("");
  const [profitText, setProfitText] = useState(0);
  const [profitName, setProfitName] = useState("");

  const handleAddExpense = () => {
    dispatch(
      addExpense({
        name: expenseName,
        amount: Number(expenseText),
      }),
    );
    setExpenseName("");
    setExpenseText(0);
  };
  const handleAddProfit = () => {
    dispatch(
      addProfit({
        name: profitName,
        amount: Number(profitText),
      }),
    );
    setProfitName("");
    setProfitText(0);
  };

  const expenses = useSelector((store) => store.expense.value);
  const profits = useSelector((store) => store.profit.value);

  const totalExpense = expenses.reduce((total, expense) => total + expense.amount, 0);
  const totalProfit = profits.reduce((total, profit) => total + profit.amount, 0);
  const netAmount = totalProfit - totalExpense;

  return (
    <div className="w-full max-w-115 mx-auto bg-hunter-green border-2 border-fern rounded-[28px] p-8 md:p-10 shadow-[0_20px_50px_rgba(52,78,65,0.6)] flex flex-col items-center gap-8 relative select-none">
      <span className="text-[10px] font-extrabold tracking-[0.25em] text-dry-sage opacity-90 border-b border-fern pb-1.5 uppercase">
        Verdant Budget
      </span>

      <div className="flex flex-col items-center gap-1.5 mt-2">
        <span className="text-[11px] font-bold tracking-[0.2em] text-dry-sage/80 uppercase">
          Net Balance
        </span>
        <h1 className="text-5xl md:text-6xl font-black text-dust-grey tracking-tight">
          {netAmount}
        </h1>
      </div>

      <div className="flex flex-col items-center justify-center gap-6 w-full">
        <div className="flex gap-4 w-full">
          <div className="flex-1 bg-pine-teal border border-fern rounded-2xl p-4 flex flex-col items-center gap-1 hover:-translate-y-1 hover:border-dry-sage transition-all duration-300 shadow-[0_4px_12px_rgba(52,78,65,0.3)]">
            <span className="text-[10px] font-bold tracking-wider text-dry-sage uppercase">
              Total Expense
            </span>
            <h3 className="text-xl font-bold text-dust-grey">
              ↓ {totalExpense}
            </h3>
          </div>
          <div className="flex-1 bg-pine-teal border border-fern rounded-2xl p-4 flex flex-col items-center gap-1 hover:-translate-y-1 hover:border-dry-sage transition-all duration-300 shadow-[0_4px_12px_rgba(52,78,65,0.3)]">
            <span className="text-[10px] font-bold tracking-wider text-dry-sage uppercase">
              Total Profit
            </span>
            <h3 className="text-xl font-bold text-dust-grey">
              ↑ {totalProfit}
            </h3>
          </div>
        </div>

        <div className="flex gap-4 w-full mt-2">
          <div className="flex-1 flex flex-col gap-3">
            <input
              className="w-full bg-pine-teal border border-fern rounded-xl py-2.5 px-3 text-center text-dust-grey font-semibold text-[15px] outline-none placeholder:text-dry-sage/50 focus:border-dry-sage focus:ring-2 focus:ring-dry-sage/20 transition-all duration-200"
              type="text"
              placeholder="Reason for the Expense"
              value={expenseName}
              onChange={(e) => setExpenseName(e.target.value)}
            />
            <input
              className="w-full bg-pine-teal border border-fern rounded-xl py-2.5 px-3 text-center text-dust-grey font-semibold text-[15px] outline-none placeholder:text-dry-sage/50 focus:border-dry-sage focus:ring-2 focus:ring-dry-sage/20 transition-all duration-200"
              type="number"
              placeholder="0.00"
              value={expenseText}
              onChange={(e) => setExpenseText(e.target.value)}
            />
            <button
              className="w-full bg-dust-grey text-pine-teal border-2 border-dust-grey font-extrabold text-[13px] tracking-wide uppercase py-3 px-4 rounded-xl cursor-pointer hover:bg-dry-sage hover:border-dry-sage hover:-translate-y-0.5 transition-all duration-200 shadow-[0_4px_10px_rgba(88,129,87,0.2)] active:translate-y-0"
              onClick={() => handleAddExpense()}
            >
              Add Expense
            </button>
          </div>
          <div className="flex-1 flex flex-col gap-3">
            <input
              className="w-full bg-pine-teal border border-fern rounded-xl py-2.5 px-3 text-center text-dust-grey font-semibold text-[15px] outline-none placeholder:text-dry-sage/50 focus:border-dry-sage focus:ring-2 focus:ring-dry-sage/20 transition-all duration-200"
              type="text"
              placeholder="Reason for the Profit"
              value={profitName}
              onChange={(e) => setProfitName(e.target.value)}
            />
            <input
              className="w-full bg-pine-teal border border-fern rounded-xl py-2.5 px-3 text-center text-dust-grey font-semibold text-[15px] outline-none placeholder:text-dry-sage/50 focus:border-dry-sage focus:ring-2 focus:ring-dry-sage/20 transition-all duration-200"
              type="number"
              placeholder="0.00"
              value={profitText}
              onChange={(e) => setProfitText(e.target.value)}
            />
            <button
              className="w-full bg-dust-grey text-pine-teal border-2 border-dust-grey font-extrabold text-[13px] tracking-wide uppercase py-3 px-4 rounded-xl cursor-pointer hover:bg-dry-sage hover:border-dry-sage hover:-translate-y-0.5 transition-all duration-200 shadow-[0_4px_10px_rgba(88,129,87,0.2)] active:translate-y-0"
              onClick={() => handleAddProfit()}
            >
              Add Profit
            </button>
          </div>
        </div>

        {/* History Log Section */}
        <div className="flex gap-4 w-full border-t border-fern/30 pt-6">
          <div className="flex-1 flex flex-col gap-2">
            <span className="text-[10px] font-bold tracking-wider text-dry-sage uppercase mb-1">
              Expense History
            </span>
            <div className="flex flex-col gap-2 max-h-32 overflow-y-auto pr-1 custom-scrollbar">
              {expenses.length === 0 ? (
                <span className="text-xs text-dry-sage/50 italic">No expenses yet</span>
              ) : (
                expenses.map((item, index) => (
                  <div key={index} className="flex justify-between items-center bg-pine-teal/50 border border-fern/30 rounded-xl py-2 px-3 text-sm text-dust-grey">
                    <span className="truncate font-medium">{item.name || "Expense"}</span>
                    <span className="font-bold text-red-400">-{item.amount}</span>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <span className="text-[10px] font-bold tracking-wider text-dry-sage uppercase mb-1">
              Profit History
            </span>
            <div className="flex flex-col gap-2 max-h-32 overflow-y-auto pr-1 custom-scrollbar">
              {profits.length === 0 ? (
                <span className="text-xs text-dry-sage/50 italic">No profit yet</span>
              ) : (
                profits.map((item, index) => (
                  <div key={index} className="flex justify-between items-center bg-pine-teal/50 border border-fern/30 rounded-xl py-2 px-3 text-sm text-dust-grey">
                    <span className="truncate font-medium">{item.name || "Profit"}</span>
                    <span className="font-bold text-green-400">+{item.amount}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;
