const defaultFilters = { searchText: "", category: "All", sortBy: "date-desc" };

function sortExpenses(expenses, sortBy) {
  const [field, direction] = sortBy.split("-");
  const order = direction === "asc" ? 1 : -1;

  return [...expenses].sort((first, second) => {
    const difference =
      field === "amount"
        ? first.amount - second.amount
        : first.date.localeCompare(second.date);

    return difference * order;
  });
}

function getVisibleExpenses(expenses, filters) {
  const keyword = filters.searchText.trim().toLowerCase();

  const matchedExpenses = expenses.filter((expense) => {
    const matchesTitle = expense.title.toLowerCase().includes(keyword);
    const matchesCategory =
      filters.category === "All" || expense.category === filters.category;

    return matchesTitle && matchesCategory;
  });

  return sortExpenses(matchedExpenses, filters.sortBy);
}

export { defaultFilters, getVisibleExpenses };
