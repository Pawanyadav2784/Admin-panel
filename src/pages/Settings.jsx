
import Sidebar from "../components/Sidebar";
import PageWrapper from "../components/PageWrapper";

function Settings() {
  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <PageWrapper>
          <h1>Settings</h1>
          <button>Change Password</button>
          <button>Update Profile</button>
        </PageWrapper>
      </div>
    </div>
  );
}

export default Settings;