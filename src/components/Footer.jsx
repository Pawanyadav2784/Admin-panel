import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        marginTop: 40,
        padding: 20,
        textAlign: "center",
        background: "rgba(255,255,255,0.05)",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "12px",
        backdropFilter: "blur(6px)"
      }}
    >
      <div style={{ fontSize: "14px", opacity: 0.8 }}>
        © 2026 LockX Technologies. Secure. Scalable. Smart.
      </div>

      <div style={{ marginTop: 8, fontSize: "13px", opacity: 0.6 }}>
        Designed & Developed by LockX Technologies 🚀
      </div>
    </motion.footer>
  );
}

export default Footer;