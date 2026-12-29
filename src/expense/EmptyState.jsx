import emptyState from "../assets/empty-state.svg";

export default function EmptyState({ onAddClick })  {
  return (
    <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-[#111827]/20 shadow-sm">
      <img src={emptyState} alt="" className="w-36 h-36 mx-auto mb-5" />
      <h3 className="text-xl font-bold">List is empty!</h3>
      <p className="text-sm text-[#6B7280] mt-2 max-w-sm mx-auto">
        You haven't recorded any expenses yet. Keep your finances organized by
        adding your first transaction.
      </p>
      <button
  type="button"
  onClick={onAddClick}
  className="mt-6 bg-[#FAD4C0] hover:bg-[#f5c0a7] px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm border border-[#111827]/10 cursor-pointer"
>
  + Add First Expense
</button>
    </div>
  );
}