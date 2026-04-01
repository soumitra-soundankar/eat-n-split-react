import FormSplitBill from "./components/form-split-bill/FormSplitBill";
import Sidebar from "./components/sidebar/Sidebar";
import "./styles/index.css";
import { useState } from "react";

const dummyFriends = [
  {
    id: 1,
    name: "Alice",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    balance: 25.0,
  },
  {
    id: 2,
    name: "Bob",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    balance: -10.0,
  },
  {
    id: 3,
    name: "Charlie",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    balance: 0.0,
  },
];

function App() {
  const [showFormSplitBill, setShowFormSplitBill] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [friends, setFriends] = useState([]);

  function handleOnFriendAdded(friend) {
    setFriends((friends) => [...friends, friend]);
  }

  function onShowFormSplitBill(friend) {
    setSelectedFriend(friend);
    setShowFormSplitBill(true);
  }

  function handleOnBillSplit(friend) {
    setFriends((friends) =>
      friends.map((f) => (f.id === friend.id ? friend : f)),
    );
  }

  return (
    <div className="app">
      <Sidebar
        friends={friends}
        onShowFormSplitBill={onShowFormSplitBill}
        onFriendAdded={handleOnFriendAdded}
      />
      {showFormSplitBill && (
        <FormSplitBill
          friend={selectedFriend}
          setShowFormSplitBill={setShowFormSplitBill}
          handleOnBillSplit={handleOnBillSplit}
        />
      )}
    </div>
  );
}

export default App;
