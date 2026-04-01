import "../../styles/index.css";
import Button from "../Button/Button";

function Friend({ friend, onShowFormSplitBill }) {
  function handleOnSelect() {
    onShowFormSplitBill(friend);
  }

  return (
    <li>
      <img src={friend.avatar} alt={friend.name} className="friend-avatar" />
      <h3>{friend.name}</h3>
      {friend.balance < 0 && (
        <p className="red">
          You owe {friend.name} ₹ {Math.abs(friend.balance).toFixed(2)}
        </p>
      )}
      {friend.balance > 0 && (
        <p className="green">
          {friend.name} owes you ₹ {friend.balance.toFixed(2)}
        </p>
      )}
      {friend.balance === 0 && <p>You and {friend.name} are even</p>}
      <Button onClick={handleOnSelect}>Select</Button>
    </li>
  );
}

export default Friend;
