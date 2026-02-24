
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";
import { motion, AnimatePresence } from "framer-motion";

function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New User Registration",
      message: "A new user has registered on the platform using Google OAuth authentication.",
      date: "23 Feb 2026 • 10:30 AM",
      read: false,
    },
    {
      id: 2,
      title: "Server Maintenance",
      message: "Scheduled server maintenance will occur on 25 Feb 2026 from 1:00 AM to 3:00 AM.",
      date: "22 Feb 2026 • 08:15 PM",
      read: true,
    },
  ]);

  const toggleRead = (id) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, read: !n.read } : n
      )
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>

          <h1>Notification Center</h1>
          <p style={{ marginBottom: 20 }}>
            Unread Notifications: <strong>{unreadCount}</strong>
          </p>

          <AnimatePresence>
            {notifications.map((n) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                whileHover={{ scale: 1.02 }}
                style={{
                  background: n.read
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(99,102,241,0.15)",
                  padding: 20,
                  marginBottom: 15,
                  borderRadius: 12,
                  borderLeft: n.read
                    ? "4px solid #64748b"
                    : "4px solid #6366f1",
                }}
              >
                <h3 style={{ margin: 0 }}>{n.title}</h3>

                <p style={{ marginTop: 8 }}>{n.message}</p>

                <small style={{ color: "#94a3b8" }}>{n.date}</small>

                <div style={{ marginTop: 10 }}>
                  <button onClick={() => toggleRead(n.id)}>
                    {n.read ? "Mark as Unread" : "Mark as Read"}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

        </PageWrapper>
      </div>
    </div>
  );
}

export default Notifications;