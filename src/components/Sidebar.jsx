
import { NavLink } from "react-router-dom";
import { 
  FaHome, FaUsers, FaChartBar, FaCog, FaBell, 
  FaEnvelope, FaFileInvoice, FaClipboardList,
  FaShoppingCart, FaUserShield, FaLayerGroup,
  FaCalendarAlt, FaQuestionCircle
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>AdminPro</h2>

      <ul>
        <li><NavLink to="/"> <FaHome/> Dashboard</NavLink></li>
        <li><NavLink to="/users"> <FaUsers/> Users</NavLink></li>
        <li><NavLink to="/reports"> <FaChartBar/> Reports</NavLink></li>
        <li><NavLink to="/analytics"> <FaLayerGroup/> Analytics</NavLink></li>
        <li><NavLink to="/orders"> <FaShoppingCart/> Orders</NavLink></li>
        <li><NavLink to="/invoices"> <FaFileInvoice/> Invoices</NavLink></li>
        <li><NavLink to="/tasks"> <FaClipboardList/> Tasks</NavLink></li>
        <li><NavLink to="/calendar"> <FaCalendarAlt/> Calendar</NavLink></li>
        <li><NavLink to="/messages"> <FaEnvelope/> Messages</NavLink></li>
        <li><NavLink to="/notifications"> <FaBell/> Notifications</NavLink></li>
        <li><NavLink to="/roles"> <FaUserShield/> Role Management</NavLink></li>
        <li><NavLink to="/settings"> <FaCog/> Settings</NavLink></li>
        <li><NavLink to="/support"> <FaQuestionCircle/> Support</NavLink></li>
      </ul>
    </div>
  );
}

export default Sidebar;