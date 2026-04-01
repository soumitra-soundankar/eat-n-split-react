import "../../styles/index.css";
import Button from "../Button/Button";
import { useState } from "react";

function FormAddFriend({ onFriendAdded }) {
  const [friendName, setFriendName] = useState("");
  const [avatar, setAvatar] = useState(
    `https://i.pravatar.cc/48?id=${crypto.randomUUID()}`,
  );

  function handleAddFriend(e) {
    e.preventDefault();

    if (!friendName || !avatar) return;

    const friend = {
      id: Date.now(),
      name: friendName,
      avatar: avatar,
      balance: 0,
    };
    onFriendAdded(friend);
    setFriendName("");
    setAvatar(
      `https://i.pravatar.cc/48?id=${crypto.randomUUID()}
      )}`,
    );
  }

  return (
    <>
      <form className="form-add-friend " onSubmit={handleAddFriend}>
        <label>👤 Friend Name</label>
        <input
          type="text"
          value={friendName}
          onChange={(e) => setFriendName(e.target.value)}
        />
        <label>🖼️ Avatar URL</label>
        <input type="text" value={avatar} disabled />
        <Button onClick={() => {}}>Add</Button>
      </form>
    </>
  );
}

export default FormAddFriend;
