import { getAllCategories } from "../data/categories";
import { formatAmount, getTotalAmount } from "../utils/expense-utility";

export default function CategoryOverview({ expenses }) {
  const categories = getAllCategories();

  return (
    <section className="bg-white rounded-3xl p-6 border border-[#111827]/10 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-base font-bold">Category Spending Overview</h2>
          <p className="text-xs text-[#6B7280]">Real-time dynamic category distribution</p>
        </div>
        <span className="text-xs font-semibold text-[#80A1C1] bg-[#80A1C1]/10 px-3 py-1.5 rounded-full self-start sm:self-auto">
          Updated with State
        </span>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
        {categories.map((category) => {
          const categoryExpenses = expenses.filter(
            (expense) => expense.category === category.name
          );

          return (
            <li key={category.name} className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between">
              <span className="text-xs text-[#6B7280] font-medium">
                {category.icon} {category.name}
              </span>
              <span className="text-sm font-bold font-mono mt-1">
                {formatAmount(getTotalAmount(categoryExpenses))}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}