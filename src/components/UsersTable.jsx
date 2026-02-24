

import { useState } from "react";

function UsersTable() {
  const [users, setUsers] = useState([
    { name: "Pawan", email: "pawan@mail.com", status: "Active" },
    { name: "Rahul", email: "rahul@mail.com", status: "Inactive" }
  ]);

  const [search, setSearch] = useState("");

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const addUser = () => {
    const name = prompt("Enter Name");
    const email = prompt("Enter Email");
    if(name && email){
      setUsers([...users, {name, email, status:"Active"}]);
    }
  };

  const deleteUser = (index) => {
    const newUsers = [...users];
    newUsers.splice(index,1);
    setUsers(newUsers);
  };

  return (
    <div className="table-box">
      <h2>Users</h2>

      <input
        placeholder="Search user..."
        onChange={(e)=>setSearch(e.target.value)}
      />

      <button onClick={addUser}>Add User</button>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((u,i)=>(
            <tr key={i}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.status}</td>
              <td>
                <button onClick={()=>deleteUser(i)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;