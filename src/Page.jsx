import Footer from "./Footer";
import Header from "./Header";
import { useExpenses } from "./context";
import DeleteModal from "./expense/DeleteModal";
import ExpenseList from "./expense/ExpenseList";
import ExpenseModal from "./expense/ExpenseModal";
import Toolbar from "./filter/Toolbar";
import Summary from "./summary/Summary";

export default function Page() {
  const { isFormOpen, expenseToDelete } = useExpenses();

  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-[#FAD4C0]">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Summary />
        <Toolbar />
        <ExpenseList />
      </main>
      <Footer />

      {isFormOpen && <ExpenseModal />}
      {expenseToDelete && <DeleteModal />}
    </div>
  );
}
