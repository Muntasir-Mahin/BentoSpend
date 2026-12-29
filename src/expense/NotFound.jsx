import notFound from "../assets/not-found.svg";

export default function NotFound({ onReset }) {
  return (
    <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-[#111827]/20 shadow-sm">
      <img src={notFound} alt="" className="w-36 h-36 mx-auto mb-5" />
      <h3 className="text-xl font-bold">Not Found</h3>
      <p className="text-sm text-[#6B7280] mt-2 max-w-sm mx-auto">
        No expense matches your search or filter. Try another title or category.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 bg-[#FAD4C0] hover:bg-[#f5c0a7] px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm border border-[#111827]/10 cursor-pointer"
      >
        Show All Expenses
      </button>
    </div>
  );
}
