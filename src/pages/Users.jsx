

import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";
import { motion, AnimatePresence } from "framer-motion";

function Users() {
  const [users, setUsers] = useState([
    { id: 1, name: "Pawan", email: "pawan@mail.com", role: "Admin", status: "Active" },
    { id: 2, name: "Rahul", email: "rahul@mail.com", role: "Manager", status: "Inactive" },
  ]);

  const [counter, setCounter] = useState(0);
  const [showModal, setShowModal] = useState(false);

  // Animated counter
  useEffect(() => {
    let start = 0;
    const end = users.length;
    const interval = setInterval(() => {
      start++;
      setCounter(start);
      if (start === end) clearInterval(interval);
    }, 100);
  }, [users]);

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>

          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Premium Users CRM
          </motion.h1>

          {/* Animated Stats */}
          <div className="cards">
            <motion.div
              whileHover={{ scale: 1.08 }}
              className="card"
            >
              <h3>Total Users</h3>
              <h2>{counter}</h2>
            </motion.div>
          </div>

          <button onClick={() => setShowModal(true)}>Add User</button>

          {/* Animated Table */}
          <table style={{ marginTop: 20 }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>

            <AnimatePresence>
              <tbody>
                {users.map((user, index) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <button onClick={() => deleteUser(user.id)}>
                        Delete
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </AnimatePresence>
          </table>

          {/* Animated Modal */}
          <AnimatePresence>
            {showModal && (
              <motion.div
                className="modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="modal-content"
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.6 }}
                >
                  <h3>Add New User</h3>
                  <input placeholder="Name" />
                  <input placeholder="Email" />
                  <button onClick={() => setShowModal(false)}>Close</button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </PageWrapper>
      </div>
    </div>
  );
}

export default Users;