
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";

function Invoices() {
  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>
          <h1>Invoices</h1>
          <div className="card">
            <p>Invoice #12345</p>
            <p>Amount: $500</p>
            <button>Download PDF</button>
          </div>
        </PageWrapper>
      </div>
    </div>
  );
}

export default Invoices;