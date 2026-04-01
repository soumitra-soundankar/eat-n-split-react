import Button from "../Button/Button";
import "../../styles/index.css";
import { useState } from "react";

function FormSplitBill({ friend, setShowFormSplitBill, handleOnBillSplit }) {
  const [billValue, setBillValue] = useState(0.0);
  const [yourExpense, setYourExpense] = useState(0.0);
  const friendExpense = billValue - yourExpense;
  const [payer, setPayer] = useState("you");

  function handleSpltBill(e) {
    e.preventDefault();

    if (!billValue) return;

    const balance =
      payer === "you"
        ? yourExpense !== friendExpense
          ? friend.balance + friendExpense
          : 0
        : yourExpense !== friendExpense
          ? friend.balance - yourExpense
          : 0;

    const friendWithUpdatedBalance = {
      ...friend,
      balance,
    };
    console.log(friendWithUpdatedBalance);

    handleOnBillSplit(friendWithUpdatedBalance);
    setShowFormSplitBill(false);
    setBillValue(0);
    setYourExpense(0);
    setPayer("you");
  }

  return (
    <form className="form-split-bill" onSubmit={handleSpltBill}>
      <h2>Split a bill with {friend.name} </h2>
      <label>💰 Bill value</label>
      <input
        type="text"
        value={billValue}
        onChange={(e) => setBillValue(parseFloat(e.target.value) || 0)}
      />
      <label>🧍 Your expense</label>
      <input
        type="text"
        value={yourExpense}
        onChange={(e) => setYourExpense(parseFloat(e.target.value) || 0)}
      />
      <label>👯‍♂️ {friend.name}'s expense</label>
      <input type="text" disabled value={friendExpense} />
      <label>👤 Who is paying the bill?</label>
      <select value={payer} onChange={(e) => setPayer(e.target.value)}>
        <option value="you">You</option>
        <option value="friend">{friend.name}</option>
      </select>
      <Button onClick={() => {}}>Split Bill</Button>
    </form>
  );
}

export default FormSplitBill;
