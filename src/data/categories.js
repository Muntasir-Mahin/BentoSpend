const categories = [
  { name: "Food", icon: "🍱", boxStyle: "bg-tint/40 border-tint", textStyle: "text-ink" },
  { name: "Rent", icon: "🏠", boxStyle: "bg-[#80A1C1]/20 border-[#80A1C1]/40", textStyle: "text-ink" },
  { name: "Entertainment", icon: "🎬", boxStyle: "bg-purple-100 border-purple-200 dark:bg-purple-500/15 dark:border-purple-500/30", textStyle: "text-purple-900 dark:text-purple-300" },
  { name: "Medical", icon: "💊", boxStyle: "bg-red-50 border-red-200 dark:bg-red-500/15 dark:border-red-500/30", textStyle: "text-danger" },
  { name: "Utilities", icon: "⚡", boxStyle: "bg-amber-50 border-amber-200 dark:bg-amber-500/15 dark:border-amber-500/30", textStyle: "text-warning" },
  { name: "Shopping", icon: "🛍️", boxStyle: "bg-emerald-50 border-emerald-200 dark:bg-emerald-500/15 dark:border-emerald-500/30", textStyle: "text-success" },
  { name: "Education", icon: "📚", boxStyle: "bg-sky-50 border-sky-200 dark:bg-sky-500/15 dark:border-sky-500/30", textStyle: "text-sky-700 dark:text-sky-300" },
  { name: "Other", icon: "✨", boxStyle: "bg-gray-100 border-gray-200 dark:bg-gray-500/15 dark:border-gray-500/30", textStyle: "text-gray-700 dark:text-gray-300" },
];

function getAllCategories() {
  return categories;
}

function getCategory(name) {
  return categories.find((category) => category.name === name);
}

export { getAllCategories, getCategory };