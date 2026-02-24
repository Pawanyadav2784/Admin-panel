
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";

function Support() {
  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>
          <h1>Support</h1>
          <p>Email: support@adminpro.com</p>
          <button>Contact Support</button>
        </PageWrapper>
      </div>
    </div>
  );
}

export default Support;