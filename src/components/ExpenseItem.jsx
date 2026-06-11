import ExpenseCard from "./ExpenseCard.jsx";
import ExpenseDate from "./ExpenseDate.jsx";

function ExpenseItem(props) {
  return (
    <ExpenseCard>
      <h2>Expense Items</h2>
      <div>
        <ExpenseDate date={props.date} />
      </div>
      <div>{props.title}</div>
      <div>{props.amount}</div>
    </ExpenseCard>
  );
}

export default ExpenseItem;
