import ExpenseForm from "./ExpenseForm";
export default function ExpenseModal({ expenseToEdit, onSave, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/50 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-[#111827]/15 shadow-2xl"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#111827]/10 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFF5E6] flex items-center justify-center border border-[#111827]/10">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h2 id="modal-title" className="text-lg font-bold">
                {expenseToEdit ? "Edit Expense" : "Add New Expense"}
              </h2>
              <p className="text-xs text-[#6B7280]">
                {expenseToEdit
                  ? "Update the details of this transaction"
                  : "Enter details to record this transaction"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-xl bg-[#FFF5E6] hover:bg-[#FAD4C0] flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <ExpenseForm
          expenseToEdit={expenseToEdit}
          onSave={onSave}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
