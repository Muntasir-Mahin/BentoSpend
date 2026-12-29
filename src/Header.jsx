import logo from "./assets/logo.svg";
import { useExpenses } from "./context";
import ThemeToggle from "./ThemeToggle";
import SearchBox from "./filter/SearchBox";

export default function Header() {
  const { filters, dispatch } = useExpenses();

  function handleSearchChange(value) {
    dispatch({ type: "filter_changed", name: "searchText", value });
  }

  return (
    <header className="sticky top-0 z-30 bg-soft/90 backdrop-blur-md border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#111827] flex items-center justify-center shadow-sm p-1.5">
            <img src={logo} alt="BentoSpend Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight">
                Bento<span className="text-[#80A1C1]">Spend</span>
              </h1>
              <span className="hidden sm:inline px-2 py-0.5 text-[11px] font-semibold bg-[#FAD4C0] text-[#111827] rounded-full">
                v1.0
              </span>
            </div>
            <p className="hidden sm:block text-xs text-muted">Expense & Budget Manager</p>
          </div>
        </div>

        <div className="hidden md:block flex-1 max-w-md mx-6">
          <SearchBox value={filters.searchText} onChange={handleSearchChange} />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => dispatch({ type: "form_opened" })}
            aria-label="Add Expense"
            className="flex items-center gap-2 bg-[#FAD4C0] hover:bg-[#f5c0a7] text-[#111827] active:scale-[0.98] px-3 sm:px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm border border-ink/10 cursor-pointer"
          >
            <svg className="hidden min-[360px]:block h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>
              Add<span className="hidden sm:inline"> Expense</span>
            </span>
          </button>

          <div className="hidden sm:flex items-center pl-2 border-l border-ink/10">
            <div className="w-9 h-9 rounded-xl bg-[#80A1C1] flex items-center justify-center font-bold text-white text-sm shadow-sm">
              LWS
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
