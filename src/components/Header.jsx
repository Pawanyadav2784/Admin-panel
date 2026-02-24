

import { motion } from "framer-motion";

function Header() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "20px",
        background: "rgba(255,255,255,0.05)",
        padding: "15px 20px",
        borderRadius: "12px",
        backdropFilter: "blur(6px)"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
        <img
          src="/lockx-logo.jpeg"
          alt="LockX Logo"
          style={{
            height: "50px",
            filter: "drop-shadow(0 0 8px rgba(255,215,0,0.6))",
            transition: "0.3s"
          }}
        />
        <h2 style={{ margin: 0 }}>LockX Admin Panel</h2>
      </div>

      <div>
        <span style={{ fontSize: "14px", opacity: 0.8 }}>
          Welcome Back 👋
        </span>
      </div>
    </motion.div>
  );
}

export default Header;