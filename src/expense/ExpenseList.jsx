import { useExpenses } from "../context";
import EmptyState from "./EmptyState";
import ExpenseCard from "./ExpenseCard";
import NotFound from "./NotFound";

export default function ExpenseList() {
  const { expenses, visibleExpenses, dispatch } = useExpenses();
  const isEmpty = expenses.length === 0;
  const isNotFound = !isEmpty && visibleExpenses.length === 0;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold">Transactions & Records</h2>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#80A1C1]/20">
            {visibleExpenses.length}{" "}
            {visibleExpenses.length === 1 ? "Record" : "Records"}
          </span>
        </div>
        <p className="hidden sm:block text-xs text-[#6B7280]">
          Click pencil to edit, trash to delete
        </p>
      </div>

      {isEmpty && (
        <EmptyState onAddClick={() => dispatch({ type: "form_opened" })} />
      )}
      {isNotFound && (
        <NotFound onReset={() => dispatch({ type: "filters_reset" })} />
      )}

      <ul className="space-y-3">
        {visibleExpenses.map((expense) => (
          <ExpenseCard key={expense.id} expense={expense} />
        ))}
      </ul>
    </section>
  );
}
