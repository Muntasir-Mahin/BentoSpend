import { MONTHLY_BUDGET } from "../data/budget";
import { formatAmount, getDaysLeftInMonth } from "../utils/expense-utility";

export default function BudgetCard({ total }) {
  const remaining = MONTHLY_BUDGET - total;
  const spentPercent = (total / MONTHLY_BUDGET) * 100;
  const isOverBudget = remaining < 0;

  return (
    <div className="bg-gradient-to-br from-soft to-tint/40 rounded-3xl p-6 border border-ink/10 shadow-sm hover:shadow-md transition-shadow md:col-span-2 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Monthly Budget Target</h2>
          <p className="text-xl font-bold mt-0.5">{formatAmount(MONTHLY_BUDGET)} Limit</p>
        </div>
        <div className="text-right">
          <span className="text-xs text-muted">Remaining</span>
          <p className={`text-lg font-bold font-mono ${isOverBudget ? "text-danger" : "text-success"}`}>
            {formatAmount(remaining)}
          </p>
        </div>
      </div>

      <div className="my-4">
        <div className="flex items-center justify-between text-xs font-medium mb-1.5">
          <span>Spent: {spentPercent.toFixed(1)}%</span>
          <span>Limit: {formatAmount(MONTHLY_BUDGET)}</span>
        </div>
        <div className="w-full bg-surface/70 h-3 rounded-full overflow-hidden p-0.5 border border-ink/10">
          <div
            className={`h-full rounded-full transition-all duration-500 ${isOverBudget ? "bg-danger" : "bg-ink"}`}
            style={{ width: `${Math.min(spentPercent, 100)}%` }}
          ></div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-muted pt-2 border-t border-ink/10">
        <span className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${isOverBudget ? "bg-danger" : "bg-success"}`}></span>
          {isOverBudget ? "Budget exceeded" : "Healthy spending pace"}
        </span>
        <span className="font-medium">{getDaysLeftInMonth()} Days Left</span>
      </div>
    </div>
  );
}