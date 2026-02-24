

import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

function Orders() {
  const [orders] = useState([
    { id: 1, product: "Laptop", price: 800, status: "Shipped", month: "Jan" },
    { id: 2, product: "Phone", price: 500, status: "Pending", month: "Feb" },
    { id: 3, product: "Tablet", price: 300, status: "Shipped", month: "Mar" },
    { id: 4, product: "Monitor", price: 400, status: "Cancelled", month: "Jan" },
    { id: 5, product: "Keyboard", price: 200, status: "Shipped", month: "Feb" },
  ]);

  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    const total = orders.reduce((sum, o) => sum + o.price, 0);
    let count = 0;
    const interval = setInterval(() => {
      count += total / 50;
      if (count >= total) {
        setTotalRevenue(total);
        clearInterval(interval);
      } else {
        setTotalRevenue(Math.floor(count));
      }
    }, 20);
  }, [orders]);

  // Monthly Revenue
  const revenueData = Object.values(
    orders.reduce((acc, order) => {
      if (!acc[order.month]) {
        acc[order.month] = { month: order.month, revenue: 0 };
      }
      acc[order.month].revenue += order.price;
      return acc;
    }, {})
  );

  // Growth %
  const growth =
    revenueData.length > 1
      ? (
          ((revenueData[revenueData.length - 1].revenue -
            revenueData[0].revenue) /
            revenueData[0].revenue) *
          100
        ).toFixed(1)
      : 0;

  // Status Distribution
  const statusData = Object.values(
    orders.reduce((acc, order) => {
      if (!acc[order.status]) {
        acc[order.status] = { name: order.status, value: 0 };
      }
      acc[order.status].value += 1;
      return acc;
    }, {})
  );

  const COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

  // Export CSV
  const exportCSV = () => {
    const csv = [
      ["Product", "Price", "Status", "Month"],
      ...orders.map(o => [o.product, o.price, o.status, o.month])
    ]
      .map(e => e.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "orders.csv";
    link.click();
  };

  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>

          <h1>Orders SaaS Analytics</h1>

          {/* KPI Cards */}
          <div className="cards">
            <motion.div whileHover={{ scale: 1.05 }} className="card">
              <h3>Total Revenue</h3>
              <h2>${totalRevenue}</h2>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} className="card">
              <h3>Revenue Growth</h3>
              <h2>{growth}%</h2>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} className="card">
              <h3>Total Orders</h3>
              <h2>{orders.length}</h2>
            </motion.div>
          </div>

          <button onClick={exportCSV} style={{ marginTop: 20 }}>
            Export CSV
          </button>

          {/* Revenue Bar Chart */}
          <div className="chart-box">
            <h3>Monthly Revenue</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <XAxis dataKey="month" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip />
                <Bar dataKey="revenue" fill="#6366f1" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Trend Line */}
          <div className="chart-box">
            <h3>Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <XAxis dataKey="month" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#22c55e" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Status Pie Chart */}
          <div className="chart-box">
            <h3>Order Status Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={statusData} dataKey="value" outerRadius={100}>
                  {statusData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

        </PageWrapper>
      </div>
    </div>
  );
}

export default Orders;