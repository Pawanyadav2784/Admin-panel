
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";

function Messages() {
  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>
          <h1>Messages</h1>
          <div className="card">
            <p><strong>HR:</strong> Interview scheduled tomorrow.</p>
          </div>
        </PageWrapper>
      </div>
    </div>
  );
}

export default Messages;