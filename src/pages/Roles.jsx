

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";
import { motion, AnimatePresence } from "framer-motion";

function Roles() {
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: "Admin",
      permissions: ["Dashboard", "Users", "Orders", "Settings"],
    },
    {
      id: 2,
      name: "Manager",
      permissions: ["Dashboard", "Orders"],
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    permissions: [],
  });

  const allPermissions = [
    "Dashboard",
    "Users",
    "Orders",
    "Analytics",
    "Reports",
    "Settings",
  ];

  const handlePermissionChange = (perm) => {
    setForm((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(perm)
        ? prev.permissions.filter((p) => p !== perm)
        : [...prev.permissions, perm],
    }));
  };

  const saveRole = () => {
    if (!form.name) return;

    if (editId) {
      setRoles(
        roles.map((r) =>
          r.id === editId ? { ...form, id: editId } : r
        )
      );
    } else {
      setRoles([...roles, { ...form, id: Date.now() }]);
    }

    setForm({ name: "", permissions: [] });
    setEditId(null);
    setShowModal(false);
  };

  const deleteRole = (id) => {
    setRoles(roles.filter((r) => r.id !== id));
  };

  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>

          <h1>Role Management (RBAC)</h1>

          <button onClick={() => setShowModal(true)}>+ Create Role</button>

          <div style={{ marginTop: 20 }}>

            <AnimatePresence>
              {roles.map((role) => (
                <motion.div
                  key={role.id}
                  className="card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  whileHover={{ scale: 1.03 }}
                  style={{ marginBottom: 15 }}
                >
                  <h3>{role.name}</h3>

                  <div style={{ marginTop: 10 }}>
                    {role.permissions.map((perm, index) => (
                      <span
                        key={index}
                        style={{
                          display: "inline-block",
                          background: "#6366f1",
                          color: "white",
                          padding: "4px 10px",
                          borderRadius: "20px",
                          marginRight: 8,
                          fontSize: 12,
                        }}
                      >
                        {perm}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: 10 }}>
                    <button
                      onClick={() => {
                        setForm(role);
                        setEditId(role.id);
                        setShowModal(true);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      style={{ background: "#ef4444", marginLeft: 10 }}
                      onClick={() => deleteRole(role.id)}
                    >
                      Delete
                    </button>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>

          </div>

          {/* Modal */}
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
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.7 }}
                >
                  <h3>{editId ? "Edit Role" : "Create Role"}</h3>

                  <input
                    placeholder="Role Name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                  />

                  <div style={{ marginTop: 10 }}>
                    {allPermissions.map((perm) => (
                      <div key={perm}>
                        <input
                          type="checkbox"
                          checked={form.permissions.includes(perm)}
                          onChange={() => handlePermissionChange(perm)}
                        />
                        <label style={{ marginLeft: 8 }}>{perm}</label>
                      </div>
                    ))}
                  </div>

                  <button onClick={saveRole} style={{ marginTop: 10 }}>
                    Save Role
                  </button>

                  <button
                    onClick={() => {
                      setShowModal(false);
                      setEditId(null);
                      setForm({ name: "", permissions: [] });
                    }}
                  >
                    Cancel
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </PageWrapper>
      </div>
    </div>
  );
}

export default Roles;