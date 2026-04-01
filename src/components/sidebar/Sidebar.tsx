import Friend from "../friend/Friend";
import "../../styles/index.css";
import FormAddFriend from "../form-add-friend/FormAddFriend";
import Button from "../Button/Button";
import { useState } from "react";

function Sidebar({ friends, onShowFormSplitBill, onFriendAdded }) {
  const [showAddFriend, setShowAddForm] = useState(false);

  function handleToggleAddFriend() {
    setShowAddForm((show) => !show);
  }

  function handleOnFriendAdded(friend) {
    onFriendAdded(friend);
    setShowAddForm(false);
  }

  if (friends.length === 0)
    return <FormAddFriend onFriendAdded={handleOnFriendAdded} />;

  return (
    <div className="sidebar">
      <ul>
        {friends.map((friend) => (
          <Friend
            key={friend.id}
            friend={friend}
            onShowFormSplitBill={onShowFormSplitBill}
          />
        ))}
      </ul>
      {showAddFriend && <FormAddFriend onFriendAdded={handleOnFriendAdded} />}
      <Button onClick={handleToggleAddFriend}>
        {showAddFriend ? "Close" : "Add Friend"}
      </Button>
    </div>
  );
}

export default Sidebar;
