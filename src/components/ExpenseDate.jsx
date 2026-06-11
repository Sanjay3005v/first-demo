function ExpenseDate(data) {
  const day = data.date.toLocaleString("en-US", { day: "2-digit" });
  const month = data.date.toLocaleString("en-US", { month: "long" });
  const year = data.date.getFullYear();
  return (
    <div>
      <div>{day}</div>
      <div>{month}</div>
      <div>{year}</div>
    </div>
  );
}

export default ExpenseDate;
