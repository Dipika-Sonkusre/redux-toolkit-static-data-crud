import { useSelector, useDispatch } from "react-redux";
import { deleteUser, updateUser } from "./usersSlice";
import UserForm from "./UserForm";
import { useState } from "react";

const UserList = () => {
  const users = useSelector((state) => state.users.list);
  const dispatch = useDispatch();

  const [editingUser, setEditingUser] = useState(null);
  console.log("🚀 ~ UserList ~ editingUser:", editingUser)

  return (
    <div>
      <UserForm editingUser={editingUser} setEditingUser={setEditingUser} />

      <h2>User List</h2>
      <table style={{ width: "100%", textAlign: "center" }} border={1}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <button onClick={() => setEditingUser(user)}>
                    Update
                  </button>
                  <button onClick={() => dispatch(deleteUser(user.id))}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
