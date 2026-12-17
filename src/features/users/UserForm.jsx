import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { createUser, updateUser } from "./usersSlice";

const UserForm = ({ editingUser, setEditingUser }) => {
  const dispatch = useDispatch();

  const [name, setName] = useState(editingUser ? editingUser.name : "");
  const [email, setEmail] = useState(editingUser ? editingUser.email : "");

  const handleSubmit = () => {
    if (editingUser) {
      alert("User edited successfully!");
      dispatch(
        updateUser({
          id: editingUser.id,
          name,
          email,
        }),
      );
    } else {
      alert("User added successfully!");
      dispatch(
        createUser({
          id: new Date().getTime(),
          name,
          email,
        }),
      );
    }
    setEmail("");
    setName("");
    setEditingUser(null);
  };

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
    }
  }, [editingUser]);

  return (
    <div>
      <h1>User Form</h1>
      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <br />
        <button type="submit" onClick={handleSubmit}>
          {editingUser ? "Update User" : "Add User"}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
