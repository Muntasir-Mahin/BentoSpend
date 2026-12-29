export default function SortSelect({ value, onChange }) {
  return (
    <div className="flex items-center gap-2 text-xs text-[#6B7280]">
      <label htmlFor="sort-by" className="font-medium whitespace-nowrap">
        Sort by:
      </label>
      <div className="relative">
        <select
          id="sort-by"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="appearance-none bg-[#FFF5E6] border border-[#111827]/15 text-[#111827] text-xs font-semibold rounded-xl pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-[#80A1C1] cursor-pointer"
        >
          <option value="date-desc">Date: Newest First</option>
          <option value="date-asc">Date: Oldest First</option>
          <option value="amount-desc">Amount: High to Low</option>
          <option value="amount-asc">Amount: Low to High</option>
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#111827]">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </div>
    </div>
  );
}
