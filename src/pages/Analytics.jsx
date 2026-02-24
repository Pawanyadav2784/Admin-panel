

import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", sales: 400 },
  { name: "Feb", sales: 700 },
  { name: "Mar", sales: 1200 }
];

function Analytics() {
  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>
          <h1>Analytics</h1>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
                <XAxis dataKey="name" stroke="#fff"/>
                <YAxis stroke="#fff"/>
                <Tooltip/>
                <Bar dataKey="sales" fill="#6366f1"/>
              </BarChart>
            </ResponsiveContainer>
          </div>

        </PageWrapper>
      </div>
    </div>
  );
}

export default Analytics;