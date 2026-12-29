import { useState } from "react";
import Footer from "./Footer";
import Header from "./Header";
import { getAllExpenses } from "./data/expenses";
import DeleteModal from "./expense/DeleteModal";
import ExpenseList from "./expense/ExpenseList";
import ExpenseModal from "./expense/ExpenseModal";
import Toolbar from "./filter/Toolbar";
import Summary from "./summary/Summary";
import { defaultFilters, getVisibleExpenses } from "./utils/filter-expenses";

export default function App() {
  const [expenses, setExpenses] = useState(getAllExpenses());
  const [showModal, setShowModal] = useState(false);
  const [expenseToEdit, setExpenseToEdit] = useState(null);
  const [expenseToDelete, setExpenseToDelete] = useState(null);
  const [filters, setFilters] = useState(defaultFilters);

  const visibleExpenses = getVisibleExpenses(expenses, filters);

  function handleFilterChange(name, value) {
    setFilters({ ...filters, [name]: value });
  }

  function handleResetFilters() {
    setFilters(defaultFilters);
  }

  function handleOpenModal() {
    setShowModal(true);
  }

  function handleEditClick(expense) {
    setExpenseToEdit(expense);
    setShowModal(true);
  }

  function handleCloseModal() {
    setShowModal(false);
    setExpenseToEdit(null);
  }

  function handleAddExpense(expenseData) {
    const newExpense = {
      ...expenseData,
      id: crypto.randomUUID(),
      type: "expense",
    };

    setExpenses([newExpense, ...expenses]);
    handleCloseModal();
  }

  function handleUpdateExpense(expenseData) {
    const updatedExpenses = expenses.map((expense) =>
      expense.id === expenseToEdit.id ? { ...expense, ...expenseData } : expense
    );

    setExpenses(updatedExpenses);
    handleCloseModal();
  }

  function handleDeleteExpense() {
    const remainingExpenses = expenses.filter(
      (expense) => expense.id !== expenseToDelete.id
    );

    setExpenses(remainingExpenses);
    setExpenseToDelete(null);
  }

  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-[#FAD4C0]">
      <Header
        searchText={filters.searchText}
        onSearchChange={(value) => handleFilterChange("searchText", value)}
        onAddClick={handleOpenModal}
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Summary expenses={expenses} visibleCount={visibleExpenses.length} />
        <Toolbar
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />
        <ExpenseList
          expenses={visibleExpenses}
          totalCount={expenses.length}
          onAddClick={handleOpenModal}
          onEditClick={handleEditClick}
          onDeleteClick={setExpenseToDelete}
          onReset={handleResetFilters}
        />
      </main>
      <Footer />

      {showModal && (
        <ExpenseModal
          expenseToEdit={expenseToEdit}
          onSave={expenseToEdit ? handleUpdateExpense : handleAddExpense}
          onClose={handleCloseModal}
        />
      )}

      {expenseToDelete && (
        <DeleteModal
          title={expenseToDelete.title}
          onConfirm={handleDeleteExpense}
          onClose={() => setExpenseToDelete(null)}
        />
      )}
    </div>
  );
}
