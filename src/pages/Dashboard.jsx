
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header"; // 👈 YE ADD KIYA
import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const data = [
  { name: "Jan", users: 400 },
  { name: "Feb", users: 800 },
  { name: "Mar", users: 1200 },
];

const pieData = [
  { name: "Desktop", value: 60 },
  { name: "Mobile", value: 40 },
];

const COLORS = ["#6366f1", "#22c55e"];

function Dashboard() {
  return (
    <div className="container">
      <Sidebar />
      <div className="main">

        <Header /> {/* 👈 YE ADD KIYA */}

        <PageWrapper>

          <h1>Dashboard Overview</h1>

          <div className="cards">
            {["Users", "Revenue", "Orders"].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="card"
              >
                <h3>{item}</h3>
                <h2>{Math.floor(Math.random()*1000)}</h2>
              </motion.div>
            ))}
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <XAxis dataKey="name" stroke="#fff"/>
                <YAxis stroke="#fff"/>
                <Tooltip/>
                <Line type="monotone" dataKey="users" stroke="#22c55e"/>
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={100}>
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip/>
              </PieChart>
            </ResponsiveContainer>
          </div>

        </PageWrapper>
      </div>
    </div>
  );
}

export default Dashboard;