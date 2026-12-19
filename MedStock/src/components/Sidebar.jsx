
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Pill,
  Truck,
  Package,
  CalendarClock,
  ArrowLeftRight,
  ChartNoAxesCombined,
  Settings,
  Activity,
} from "lucide-react";

// Sidebar Menu Items
const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Medicines",
    path: "/medicines",
    icon: Pill,
  },
  {
    name: "Suppliers",
    path: "/suppliers",
    icon: Truck,
  },
  {
    name: "Stock Management",
    path: "/stock",
    icon: Package,
  },
  {
    name: "Stock Status",
    path: "/stock-status",
    icon: Activity,
  },
  {
    name: "Expiry Alerts",
    path: "/expiry-alerts",
    icon: CalendarClock,
  },
  {
    name: "Transactions",
    path: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: ChartNoAxesCombined,
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* BRAND */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Activity size={25} />
        </div>

        <div>
          <h2>MedStock</h2>
          <span>Inventory System</span>
        </div>
      </div>

      {/* MAIN MENU */}
      <div className="sidebar-section">
        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* BOTTOM SECTION */}
      <div className="sidebar-bottom">

        {/* SETTINGS */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        {/* ADMIN PROFILE */}
        <div className="sidebar-profile">
          <div className="profile-avatar">MK</div>

          <div>
            <h4>Med Admin</h4>
            <span>Administrator</span>
          </div>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
