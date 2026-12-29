import ExpenseProvider from "./context/ExpenseProvider";
import Page from "./Page";

export default function App() {
  return (
    <ExpenseProvider>
      <Page />
    </ExpenseProvider>
  );
}
