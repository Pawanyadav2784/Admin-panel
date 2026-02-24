
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";

function Reports() {
  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>
          <h1>Reports</h1>

          <motion.div whileHover={{ scale: 1.03 }} className="card">
            <h3>Monthly Report</h3>
            <p>Revenue: $12,500</p>
            <button>Download</button>
          </motion.div>

        </PageWrapper>
      </div>
    </div>
  );
}

export default Reports;