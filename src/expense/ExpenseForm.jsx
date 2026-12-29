import { useState } from "react";
import { getAllCategories } from "../data/categories";
import { getExpenseError } from "../utils/validate-expense";
import FormField from "./FormField";

const emptyForm = { title: "", amount: "", category: "", date: "", note: "" };

const inputStyle =
  "w-full px-4 py-2.5 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all";

export default function ExpenseForm({ expenseToEdit, onSave, onClose })  {
  const [formData, setFormData] = useState(expenseToEdit ?? emptyForm);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const errorMessage = getExpenseError(formData);
    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    onSave({
      ...formData,
      title: formData.title.trim(),
      amount: Number(formData.amount),
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && (
        <p role="alert" className="p-3 rounded-2xl bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#DC2626] text-xs font-medium">
          {error}
        </p>
      )}

      <FormField id="title" label="Expense Title">
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Grocery shopping, House rent, Electricity bill"
          className={inputStyle}
          autoFocus
        />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField id="amount" label="Amount ($)">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#6B7280] font-mono text-sm font-semibold">
              $
            </span>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              placeholder="0.00"
              className={`${inputStyle} pl-8 font-mono`}
            />
          </div>
        </FormField>

        <FormField id="category" label="Category">
          <div className="relative">
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`${inputStyle} appearance-none cursor-pointer`}
            >
              <option value="" disabled>
                Select category
              </option>
              {getAllCategories().map((category) => (
                <option key={category.name} value={category.name}>
                  {category.icon} {category.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </div>
        </FormField>
      </div>

      <FormField id="date" label="Date">
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={inputStyle}
        />
      </FormField>

      <FormField id="note" label="Note / Description" optional>
        <textarea
          id="note"
          name="note"
          value={formData.note}
          onChange={handleChange}
          rows="2"
          placeholder="Add brief details about this expense..."
          className={`${inputStyle} resize-none`}
        ></textarea>
      </FormField>

      <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#111827]/10">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#FFF5E6] hover:bg-[#FAD4C0]/40 transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#FAD4C0] hover:bg-[#f5c0a7] active:scale-[0.98] transition-all shadow-sm border border-[#111827]/10 cursor-pointer"
        >
          {expenseToEdit ? "Update Expense" : "Save Expense"}
        </button>
      </div>
    </form>
  );
}