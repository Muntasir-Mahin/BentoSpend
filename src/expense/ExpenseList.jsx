import EmptyState from "./EmptyState";
import ExpenseCard from "./ExpenseCard";
import NotFound from "./NotFound";

export default function ExpenseList({
  expenses,
  totalCount,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onReset,
}) {
  const isEmpty = totalCount === 0;
  const isNotFound = !isEmpty && expenses.length === 0;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold">Transactions & Records</h2>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#80A1C1]/20">
            {expenses.length} {expenses.length === 1 ? "Record" : "Records"}
          </span>
        </div>
        <p className="hidden sm:block text-xs text-[#6B7280]">
          Click pencil to edit, trash to delete
        </p>
      </div>

      {isEmpty && <EmptyState onAddClick={onAddClick} />}
      {isNotFound && <NotFound onReset={onReset} />}

      <ul className="space-y-3">
        {expenses.map((expense) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
            onEditClick={onEditClick}
            onDeleteClick={onDeleteClick}
          />
        ))}
      </ul>
    </section>
  );
}
