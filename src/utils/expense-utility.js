function formatAmount(amount) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getTotalAmount(expenses) {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
}

function getDaysLeftInMonth() {
  const today = new Date();
  const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  return lastDay.getDate() - today.getDate();
}

export { formatAmount, formatDate, getDaysLeftInMonth, getTotalAmount };