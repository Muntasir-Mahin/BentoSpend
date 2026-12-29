import CategoryFilter from "./CategoryFilter";
import SearchBox from "./SearchBox";
import SortSelect from "./SortSelect";

export default function Toolbar({ filters, onFilterChange, onReset }) {
  return (
    <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#111827]/10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="md:hidden">
        <SearchBox
          value={filters.searchText}
          onChange={(value) => onFilterChange("searchText", value)}
        />
      </div>

      <CategoryFilter
        selected={filters.category}
        onChange={(value) => onFilterChange("category", value)}
      />

      <div className="flex items-center gap-3 self-end lg:self-auto">
        <SortSelect
          value={filters.sortBy}
          onChange={(value) => onFilterChange("sortBy", value)}
        />
        <button
          type="button"
          title="Reset filters and sorting"
          onClick={onReset}
          className="p-2 rounded-xl bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 border border-[#111827]/10 transition-all cursor-pointer"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>
    </section>
  );
}
