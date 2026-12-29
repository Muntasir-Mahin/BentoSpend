import { useReducer } from "react";
import { expenseReducer, initialState } from "../reducers/expense-reducer";
import { getVisibleExpenses } from "../utils/filter-expenses";
import { ExpenseContext } from "./index";

export default function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(expenseReducer, initialState);
  const visibleExpenses = getVisibleExpenses(state.expenses, state.filters);

  return (
    <ExpenseContext.Provider value={{ ...state, visibleExpenses, dispatch }}>
      {children}
    </ExpenseContext.Provider>
  );
}
