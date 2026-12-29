import { useExpenses } from "../context";
import { getTotalAmount } from "../utils/expense-utility";
import BudgetCard from "./BudgetCard";
import CategoryOverview from "./CategoryOverview";
import TotalEntriesCard from "./TotalEntriesCard";
import TotalExpenseCard from "./TotalExpenseCard";

export default function Summary() {
  const { expenses, visibleExpenses } = useExpenses();
  const total = getTotalAmount(expenses);

  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <TotalExpenseCard total={total} />
        <TotalEntriesCard
          count={expenses.length}
          visibleCount={visibleExpenses.length}
        />
        <BudgetCard total={total} />
      </section>
      <CategoryOverview expenses={expenses} />
    </>
  );
}
