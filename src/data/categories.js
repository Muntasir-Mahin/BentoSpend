const categories = [
  { name: "Food", icon: "🍱", boxStyle: "bg-[#FAD4C0]/40 border-[#FAD4C0]", textStyle: "text-[#111827]" },
  { name: "Rent", icon: "🏠", boxStyle: "bg-[#80A1C1]/20 border-[#80A1C1]/40", textStyle: "text-[#111827]" },
  { name: "Entertainment", icon: "🎬", boxStyle: "bg-purple-100 border-purple-200", textStyle: "text-purple-900" },
  { name: "Medical", icon: "💊", boxStyle: "bg-red-50 border-red-200", textStyle: "text-[#DC2626]" },
  { name: "Utilities", icon: "⚡", boxStyle: "bg-amber-50 border-amber-200", textStyle: "text-[#D97706]" },
  { name: "Shopping", icon: "🛍️", boxStyle: "bg-emerald-50 border-emerald-200", textStyle: "text-[#16A34A]" },
  { name: "Education", icon: "📚", boxStyle: "bg-sky-50 border-sky-200", textStyle: "text-sky-700" },
  { name: "Other", icon: "✨", boxStyle: "bg-gray-100 border-gray-200", textStyle: "text-gray-700" },
];

function getAllCategories() {
  return categories;
}

function getCategory(name) {
  return categories.find((category) => category.name === name);
}

export { getAllCategories, getCategory };