
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Bell,
  Menu,
  Settings,
  ChevronDown,
  AlertTriangle,
  Clock,
  Package,
  X,
  UserRound,
} from "lucide-react";

import { useMedicines } from "../context/MedicineContext";

function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const { medicines = [] } = useMedicines();

  const [search, setSearch] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Create inventory notifications
  const notifications = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return medicines.flatMap((medicine) => {
      const expiry = new Date(`${medicine.expiryDate}T00:00:00`);

      if (Number.isNaN(expiry.getTime())) return [];

      const daysLeft = Math.ceil(
        (expiry.getTime() - today.getTime()) / 86400000
      );

      if (daysLeft < 0) {
        return [{
          id: `expired-${medicine.id}`,
          type: "expired",
          title: `${medicine.name} has expired`,
          description: `Batch: ${medicine.batchNumber}`,
          icon: AlertTriangle,
          path: "/expiry-alerts",
        }];
      }

      if (daysLeft <= 30) {
        return [{
          id: `expiry-${medicine.id}`,
          type: "expiry",
          title: `${medicine.name} is expiring soon`,
          description: `${daysLeft} day(s) remaining`,
          icon: Clock,
          path: "/expiry-alerts",
        }];
      }

      if (
        Number(medicine.quantity) <= Number(medicine.lowStockLimit)
      ) {
        return [{
          id: `stock-${medicine.id}`,
          type: "stock",
          title: `${medicine.name} has low stock`,
          description: `Available quantity: ${medicine.quantity}`,
          icon: Package,
          path: "/stock-status",
        }];
      }

      return [];
    });
  }, [medicines]);

  // Search medicines
  const handleSearch = (event) => {
    event.preventDefault();

    const query = search.trim();

    if (!query) return;

    navigate(`/medicines?search=${encodeURIComponent(query)}`);

    setNotificationsOpen(false);
    setProfileOpen(false);
  };

  // Open settings
  const openSettings = () => {
    navigate("/settings");
    setProfileOpen(false);
  };

  // Open notification destination
  const openNotification = (item) => {
    navigate(item.path);
    setNotificationsOpen(false);
  };

  return (
    <header className="navbar">

      {/* LEFT SECTION */}
      <div className="navbar-left">

        <button
          className="navbar-menu-button"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <form
          className="navbar-search"
          onSubmit={handleSearch}
        >
          <Search size={19} />

          <input
            type="search"
            placeholder="Search medicines, batches, suppliers..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}

          <button type="submit" className="search-shortcut">
            Enter
          </button>
        </form>
      </div>

      {/* RIGHT SECTION */}
      <div className="navbar-actions">

        {/* NOTIFICATIONS */}
        <div className="navbar-dropdown-wrapper">

          <button
            className="navbar-icon-button notification-button"
            onClick={() => {
              setNotificationsOpen((previous) => !previous);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
          >
            <Bell size={20} />

            {notifications.length > 0 && (
              <span className="notification-count">
                {notifications.length > 99
                  ? "99+"
                  : notifications.length}
              </span>
            )}
          </button>

          {notificationsOpen && (
            <div className="navbar-dropdown notification-dropdown">

              <div className="dropdown-heading">
                <div>
                  <h3>Notifications</h3>
                  <p>{notifications.length} active alert(s)</p>
                </div>

                <button
                  className="dropdown-close"
                  onClick={() => setNotificationsOpen(false)}
                  aria-label="Close notifications"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="notification-list">

                {notifications.length === 0 ? (
                  <div className="notification-empty">
                    <Bell size={25} />
                    <p>No active notifications</p>
                    <span>Your inventory looks good.</span>
                  </div>
                ) : (
                  notifications.slice(0, 8).map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.id}
                        className="notification-item"
                        onClick={() => openNotification(item)}
                      >
                        <span
                          className={`notification-item-icon ${item.type}`}
                        >
                          <Icon size={18} />
                        </span>

                        <span className="notification-item-content">
                          <strong>{item.title}</strong>
                          <small>{item.description}</small>
                        </span>
                      </button>
                    );
                  })
                )}

              </div>

              <button
                className="dropdown-footer"
                onClick={() => {
                  navigate("/expiry-alerts");
                  setNotificationsOpen(false);
                }}
              >
                View expiry alerts
              </button>
            </div>
          )}
        </div>

        {/* PROFILE */}
        <div className="navbar-dropdown-wrapper">

          <button
            className="navbar-profile-button"
            onClick={() => {
              setProfileOpen((previous) => !previous);
              setNotificationsOpen(false);
            }}
          >
            <span className="profile-avatar">MA</span>

            <span className="profile-details">
              <strong>Med Admin</strong>
              <small>Administrator</small>
            </span>

            <ChevronDown size={16} />
          </button>

          {profileOpen && (
            <div className="navbar-dropdown profile-dropdown">

              <div className="profile-dropdown-header">
                <span className="profile-avatar large">MA</span>

                <div>
                  <strong>Med Admin</strong>
                  <small>admin@medstock.com</small>
                </div>
              </div>

              <div className="profile-dropdown-divider" />

              <button onClick={openSettings}>
                <Settings size={17} />
                Settings
              </button>

              <button onClick={openSettings}>
                <UserRound size={17} />
                Account preferences
              </button>

            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;
