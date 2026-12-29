import { createContext, useContext } from "react";

const ExpenseContext = createContext(null);

function useExpenses() {
  return useContext(ExpenseContext);
}

export { ExpenseContext, useExpenses };
