
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";
import { motion, AnimatePresence } from "framer-motion";

function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design Dashboard UI", status: "Todo", priority: "High", due: "2026-02-28" },
    { id: 2, title: "Fix Login Bug", status: "InProgress", priority: "Medium", due: "2026-03-02" },
    { id: 3, title: "Deploy Project", status: "Completed", priority: "Low", due: "2026-03-10" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    status: "Todo",
    priority: "Medium",
    due: "",
  });

  const addTask = () => {
    if (!form.title) return;
    setTasks([...tasks, { ...form, id: Date.now() }]);
    setForm({ title: "", status: "Todo", priority: "Medium", due: "" });
    setShowModal(false);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const changeStatus = (id, newStatus) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
  };

  const priorityColor = (priority) => {
    if (priority === "High") return "#ef4444";
    if (priority === "Medium") return "#f59e0b";
    return "#22c55e";
  };

  const columns = ["Todo", "InProgress", "Completed"];

  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>

          <h1>Project Task Manager</h1>

          <button onClick={() => setShowModal(true)}>+ Add Task</button>

          {/* Kanban Board */}
          <div style={{ display: "flex", gap: 20, marginTop: 20 }}>

            {columns.map((col) => (
              <div key={col} style={{ flex: 1 }}>
                <h3>{col}</h3>

                <AnimatePresence>
                  {tasks
                    .filter((task) => task.status === col)
                    .map((task) => (
                      <motion.div
                        key={task.id}
                        className="card"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        whileHover={{ scale: 1.05 }}
                        style={{ marginBottom: 15 }}
                      >
                        <h4>{task.title}</h4>

                        <p>
                          Due: <strong>{task.due || "Not set"}</strong>
                        </p>

                        <span
                          style={{
                            background: priorityColor(task.priority),
                            padding: "4px 10px",
                            borderRadius: "20px",
                            color: "white",
                            fontSize: 12,
                          }}
                        >
                          {task.priority}
                        </span>

                        <div style={{ marginTop: 10 }}>
                          {col !== "Todo" && (
                            <button onClick={() => changeStatus(task.id, "Todo")}>
                              ← Todo
                            </button>
                          )}
                          {col !== "InProgress" && (
                            <button onClick={() => changeStatus(task.id, "InProgress")}>
                              In Progress
                            </button>
                          )}
                          {col !== "Completed" && (
                            <button onClick={() => changeStatus(task.id, "Completed")}>
                              Complete →
                            </button>
                          )}
                        </div>

                        <button
                          style={{ marginTop: 10, background: "#ef4444" }}
                          onClick={() => deleteTask(task.id)}
                        >
                          Delete
                        </button>
                      </motion.div>
                    ))}
                </AnimatePresence>

              </div>
            ))}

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
                  <h3>Add New Task</h3>

                  <input
                    placeholder="Task Title"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                  />

                  <input
                    type="date"
                    value={form.due}
                    onChange={(e) =>
                      setForm({ ...form, due: e.target.value })
                    }
                  />

                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>

                  <button onClick={addTask}>Save Task</button>
                  <button onClick={() => setShowModal(false)}>Cancel</button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </PageWrapper>
      </div>
    </div>
  );
}

export default Tasks;