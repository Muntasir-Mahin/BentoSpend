function getExpenseError(formData) {
  if (!formData.title.trim()) {
    return "Please enter an expense title.";
  }
  if (Number(formData.amount) <= 0) {
    return "Please enter an amount greater than 0.";
  }
  if (!formData.category) {
    return "Please select a category.";
  }
  if (!formData.date) {
    return "Please pick a date.";
  }
  return "";
}

export { getExpenseError };