import { getAllExpenses } from "../data/expenses";
import { defaultFilters } from "../utils/filter-expenses";

const initialState = {
  expenses: getAllExpenses(),
  filters: defaultFilters,
  isFormOpen: false,
  expenseToEdit: null,
  expenseToDelete: null,
};

function expenseReducer(state, action) {
  switch (action.type) {
    case "form_opened":
      return {
        ...state,
        isFormOpen: true,
        expenseToEdit: action.expense ?? null,
      };

    case "form_closed":
      return { ...state, isFormOpen: false, expenseToEdit: null };

    case "expense_added":
      return {
        ...state,
        expenses: [action.expense, ...state.expenses],
        isFormOpen: false,
      };

    case "expense_updated":
      return {
        ...state,
        expenses: state.expenses.map((expense) =>
          expense.id === action.expense.id ? action.expense : expense
        ),
        isFormOpen: false,
        expenseToEdit: null,
      };

    case "delete_requested":
      return { ...state, expenseToDelete: action.expense };

    case "delete_cancelled":
      return { ...state, expenseToDelete: null };

    case "expense_deleted":
      return {
        ...state,
        expenses: state.expenses.filter((expense) => expense.id !== action.id),
        expenseToDelete: null,
      };

    case "filter_changed":
      return {
        ...state,
        filters: { ...state.filters, [action.name]: action.value },
      };

    case "filters_reset":
      return { ...state, filters: defaultFilters };

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

export { expenseReducer, initialState };
