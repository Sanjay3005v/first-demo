import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ExpenseItem from "./components/ExpenseItem";
import Expenses from "./components/Expenses";

function App() {
  const expenses = [
    { date: new Date(2026, 5, 11), title: "School Fees", amount: 35000 },
    { date: new Date(2026, 5, 11), title: "Travel Expenses", amount: 5000 },
    { date: new Date(2026, 5, 11), title: "Groceries", amount: 8000 },
  ];
  return (
    <div>
      <Expenses items={expenses} />
    </div>
  );
}

export default App;
