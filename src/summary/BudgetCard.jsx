import { MONTHLY_BUDGET } from "../data/budget";
import { formatAmount, getDaysLeftInMonth } from "../utils/expense-utility";

export default function BudgetCard({ total }) {
  const remaining = MONTHLY_BUDGET - total;
  const spentPercent = (total / MONTHLY_BUDGET) * 100;
  const isOverBudget = remaining < 0;

  return (
    <div className="bg-gradient-to-br from-[#FFF5E6] to-[#FAD4C0]/40 rounded-3xl p-6 border border-[#111827]/10 shadow-sm hover:shadow-md transition-shadow md:col-span-2 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Monthly Budget Target</h2>
          <p className="text-xl font-bold mt-0.5">{formatAmount(MONTHLY_BUDGET)} Limit</p>
        </div>
        <div className="text-right">
          <span className="text-xs text-[#6B7280]">Remaining</span>
          <p className={`text-lg font-bold font-mono ${isOverBudget ? "text-[#DC2626]" : "text-[#16A34A]"}`}>
            {formatAmount(remaining)}
          </p>
        </div>
      </div>

      <div className="my-4">
        <div className="flex items-center justify-between text-xs font-medium mb-1.5">
          <span>Spent: {spentPercent.toFixed(1)}%</span>
          <span>Limit: {formatAmount(MONTHLY_BUDGET)}</span>
        </div>
        <div className="w-full bg-white/70 h-3 rounded-full overflow-hidden p-0.5 border border-[#111827]/10">
          <div
            className={`h-full rounded-full transition-all duration-500 ${isOverBudget ? "bg-[#DC2626]" : "bg-[#111827]"}`}
            style={{ width: `${Math.min(spentPercent, 100)}%` }}
          ></div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#6B7280] pt-2 border-t border-[#111827]/10">
        <span className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${isOverBudget ? "bg-[#DC2626]" : "bg-[#16A34A]"}`}></span>
          {isOverBudget ? "Budget exceeded" : "Healthy spending pace"}
        </span>
        <span className="font-medium">{getDaysLeftInMonth()} Days Left</span>
      </div>
    </div>
  );
}