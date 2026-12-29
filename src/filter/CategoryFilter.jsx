import { getAllCategories } from "../data/categories";

export default function CategoryFilter({ selected, onChange }) {
  const options = [
    { name: "All", label: "All Categories" },
    ...getAllCategories().map(({ name, icon }) => ({
      name,
      label: `${icon} ${name}`,
    })),
  ];

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 lg:flex-wrap">
      {options.map((option) => {
        const isSelected = option.name === selected;

        return (
          <button
            key={option.name}
            type="button"
            onClick={() => onChange(option.name)}
            aria-pressed={isSelected}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
              isSelected
                ? "bg-[#111827] text-white border-[#111827] shadow-sm"
                : "bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 border-[#111827]/10"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
