import { motion } from "framer-motion";

function Card({ title, value }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      className="card"
    >
      <h3>{title}</h3>
      <h2>{value}</h2>
    </motion.div>
  );
}

function DashboardCards() {
  return (
    <div className="cards">
      <Card title="Total Users" value="1,240" />
      <Card title="Revenue" value="$12,500" />
      <Card title="Orders" value="320" />
    </div>
  );
}

export default DashboardCards;