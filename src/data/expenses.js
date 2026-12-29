const expenses = [
  {
    id: crypto.randomUUID(),
    title: "Office Ergonomic Chair & Desk Pad",
    amount: 480,
    category: "Shopping",
    date: "2026-08-25",
    type: "expense",
    note: "Workstation upgrade",
  },
  {
    id: crypto.randomUUID(),
    title: "Weekend Cinema & Dinner",
    amount: 150,
    category: "Entertainment",
    date: "2026-08-20",
    type: "expense",
    note: "Movie tickets and restaurant bill",
  },
  {
    id: crypto.randomUUID(),
    title: "Full Body Medical Health Checkup",
    amount: 375,
    category: "Medical",
    date: "2026-08-15",
    type: "expense",
    note: "Annual medical examination",
  },
  {
    id: crypto.randomUUID(),
    title: "High-speed Internet & Electricity",
    amount: 220,
    category: "Utilities",
    date: "2026-08-10",
    type: "expense",
    note: "Utility bill payment",
  },
  {
    id: crypto.randomUUID(),
    title: "Supermarket Grocery & Supplies",
    amount: 420,
    category: "Food",
    date: "2026-08-05",
    type: "expense",
    note: "Weekly essentials and vegetables",
  },
  {
    id: crypto.randomUUID(),
    title: "Monthly House Rent",
    amount: 1200,
    category: "Rent",
    date: "2026-08-01",
    type: "expense",
    note: "Apartment monthly lease payment",
  },
];

function getAllExpenses() {
  return expenses;
}

export { getAllExpenses };