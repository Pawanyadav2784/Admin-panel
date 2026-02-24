
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";
import { motion, AnimatePresence } from "framer-motion";

function Messages() {
  const [users] = useState([
    { id: 1, name: "HR Team", online: true },
    { id: 2, name: "Manager", online: false },
  ]);

  const [activeUser, setActiveUser] = useState(users[0]);
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to AdminPro!", sender: "them" },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input) return;
    setMessages([...messages, { id: Date.now(), text: input, sender: "me" }]);
    setInput("");
  };

  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>

          <h1>Messages</h1>

          <div style={{ display: "flex", height: "70vh", gap: 20 }}>

            {/* Left User List */}
            <div style={{ width: "30%", background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: 10 }}>
              {users.map((user) => (
                <motion.div
                  key={user.id}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setActiveUser(user)}
                  style={{
                    padding: 10,
                    cursor: "pointer",
                    marginBottom: 10,
                    borderRadius: 8,
                    background: activeUser.id === user.id ? "#6366f1" : "transparent",
                  }}
                >
                  {user.name}
                  <span
                    style={{
                      float: "right",
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: user.online ? "#22c55e" : "#ef4444",
                    }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Chat Area */}
            <div style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: 15, display: "flex", flexDirection: "column" }}>
              
              <div style={{ flex: 1, overflowY: "auto" }}>
                <AnimatePresence>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        textAlign: msg.sender === "me" ? "right" : "left",
                        marginBottom: 10,
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          padding: "8px 12px",
                          borderRadius: 12,
                          background:
                            msg.sender === "me" ? "#6366f1" : "#334155",
                          color: "white",
                        }}
                      >
                        {msg.text}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div style={{ display: "flex", marginTop: 10 }}>
                <input
                  style={{ flex: 1 }}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                />
                <button onClick={sendMessage}>Send</button>
              </div>

            </div>

          </div>

        </PageWrapper>
      </div>
    </div>
  );
}

export default Messages;