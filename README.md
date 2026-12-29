# 🍱 BentoSpend

An expense and budget manager. Record what you spend, see how much of the monthly budget is
left, and find any record by title, category, date or amount. Built with **React** and
**Tailwind CSS** for Assignment 3 of the Learn with Sumit React course.

**Live site:** https://bentospend-phi.vercel.app

## Features

- **Add, edit and delete expenses** in a dialog, without any page reload
- **One form for both jobs**: editing opens the same dialog with the old values filled in
- **Delete confirmation** that names the expense before removing it
- **Validation**: an empty or wrong field shows a message and nothing is saved
- **Live summary**: total spent, number of entries and spending per category
- **Budget tracking**: a fixed $4,000 budget; going over it is allowed and shows a negative amount
- **Search** by title, with a button to clear it
- **Filter** by category, and combine it with search
- **Sort** by date or amount, in both directions
- **Clear messages**: "List is empty!" when there is no data, "Not Found" when nothing matches
- **Dark mode**: switch with the sun/moon button; the browser remembers the choice
- **Responsive** from small phones to desktop

There is no database. Records live in React state, so a page reload brings back the sample data.

## Tech stack

- [React 19](https://react.dev) with JavaScript
- **Context API** and **`useReducer`** for state management
- [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)

No other packages are used. The dialogs are written from scratch.

## Run it locally

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/Muntasir-Mahin/BentoSpend.git
cd BentoSpend
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Shows the built site |
| `npm run lint` | Checks the code for mistakes |

## How the state works

```
component  →  dispatch(action)  →  expenseReducer  →  new state  →  Context  →  components
```

- `expenseReducer` is the only place where expenses, filters and dialogs change. It always
  returns a new object and never edits the old one.
- `ExpenseProvider` shares the state. Any component reads it with `useExpenses()`.
- The total, the remaining budget and the visible list are **calculated**, not stored, so they
  can't get out of step with the expenses.
- What you type in the form stays in `ExpenseForm` with `useState`, because no other component
  needs it. The dark mode switch in `ThemeToggle` works the same way.

## How dark mode works

Components use named colours such as `bg-surface` and `text-ink` instead of fixed ones. Each
name has a light and a dark value in `src/index.css`. The button only adds or removes the `dark`
class on `<html>`, and every colour follows.

## Project structure

```
src/
├── App.jsx                      # wraps the page in the provider
├── Page.jsx                     # page layout and dialogs
├── Header.jsx, Footer.jsx
├── ThemeToggle.jsx              # sun/moon button
├── index.css                    # light and dark colours
├── context/
│   ├── index.js                 # ExpenseContext and the useExpenses hook
│   └── ExpenseProvider.jsx      # runs useReducer and shares the state
├── reducers/expense-reducer.js  # every state change
├── expense/                     # list, card, form, dialogs, empty and not found messages
├── summary/                     # total, entries, budget and category cards
├── filter/                      # search box, category buttons, sort menu
├── data/                        # sample expenses, categories, budget
└── utils/                       # formatting, validation, filtering and sorting
```

## Credits

The design, logo and images come from the [Learn with Sumit](https://learnwithsumit.com) React
course.
