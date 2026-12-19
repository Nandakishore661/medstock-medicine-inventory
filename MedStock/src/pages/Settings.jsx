
import { useEffect, useState } from "react";
import {
  UserRound,
  Bell,
  SlidersHorizontal,
  Database,
  Download,
  Save,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import "./Settings.css";

const defaultSettings = {
  profile: {
    name: "MedStock Admin",
    email: "admin@medstock.com",
    role: "Administrator",
  },
  preferences: {
    currency: "INR",
    dateFormat: "DD/MM/YYYY",
    tableRows: "10",
  },
  notifications: {
    lowStock: true,
    expiryAlerts: true,
    stockUpdates: false,
  },
};

function loadSettings() {
  try {
    const saved = localStorage.getItem("medstock_settings");

    if (!saved) return defaultSettings;

    const parsed = JSON.parse(saved);

    return {
      profile: { ...defaultSettings.profile, ...parsed.profile },
      preferences: {
        ...defaultSettings.preferences,
        ...parsed.preferences,
      },
      notifications: {
        ...defaultSettings.notifications,
        ...parsed.notifications,
      },
    };
  } catch (error) {
    console.error("Unable to load settings:", error);
    return defaultSettings;
  }
}

function Settings() {
  const [settings, setSettings] = useState(loadSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => setMessage(""), 3000);

    return () => clearTimeout(timer);
  }, [message]);

  const updateProfile = (field, value) => {
    setSettings((previous) => ({
      ...previous,
      profile: {
        ...previous.profile,
        [field]: value,
      },
    }));
  };

  const updatePreference = (field, value) => {
    setSettings((previous) => ({
      ...previous,
      preferences: {
        ...previous.preferences,
        [field]: value,
      },
    }));
  };

  const updateNotification = (field, value) => {
    setSettings((previous) => ({
      ...previous,
      notifications: {
        ...previous.notifications,
        [field]: value,
      },
    }));
  };

  const saveSettings = (event) => {
    event.preventDefault();

    if (!settings.profile.name.trim()) {
      setMessage("Please enter your profile name.");
      return;
    }

    if (
      !settings.profile.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.profile.email)
    ) {
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      localStorage.setItem(
        "medstock_settings",
        JSON.stringify(settings)
      );

      setMessage("Settings saved successfully!");
    } catch (error) {
      console.error("Unable to save settings:", error);
      setMessage("Unable to save settings. Check browser storage.");
    }
  };

  const resetSettings = () => {
    const confirmed = window.confirm(
      "Reset all settings to their default values?"
    );

    if (!confirmed) return;

    setSettings(defaultSettings);
    localStorage.setItem(
      "medstock_settings",
      JSON.stringify(defaultSettings)
    );

    setMessage("Settings restored to defaults.");
  };

  const exportBackup = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      application: "MedStock",
      medicines: JSON.parse(
        localStorage.getItem("medstock_medicines") || "[]"
      ),
      suppliers: JSON.parse(
        localStorage.getItem("medstock_suppliers") || "[]"
      ),
      transactions: JSON.parse(
        localStorage.getItem("medstock_transactions") || "[]"
      ),
      settings,
    };

    const blob = new Blob(
      [JSON.stringify(backup, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "medstock-backup.json";
    link.click();

    URL.revokeObjectURL(url);
    setMessage("Backup downloaded successfully.");
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your profile and application preferences.</p>
        </div>
      </div>

      {message && (
        <div className="settings-message" role="status">
          {message}
        </div>
      )}

      <form onSubmit={saveSettings}>
        {/* Profile Settings */}
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon profile-icon">
              <UserRound size={20} />
            </div>

            <div>
              <h2>Profile Settings</h2>
              <p>Manage your administrator information.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="settings-field">
              <label htmlFor="profileName">Full Name</label>
              <input
                id="profileName"
                type="text"
                value={settings.profile.name}
                onChange={(e) =>
                  updateProfile("name", e.target.value)
                }
                placeholder="Enter your name"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="profileEmail">Email Address</label>
              <input
                id="profileEmail"
                type="email"
                value={settings.profile.email}
                onChange={(e) =>
                  updateProfile("email", e.target.value)
                }
                placeholder="Enter your email"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="profileRole">Role</label>
              <input
                id="profileRole"
                type="text"
                value={settings.profile.role}
                disabled
              />
            </div>
          </div>
        </section>

        {/* General Preferences */}
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon preference-icon">
              <SlidersHorizontal size={20} />
            </div>

            <div>
              <h2>General Preferences</h2>
              <p>Customize how information is displayed.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="settings-field">
              <label htmlFor="currency">Currency</label>
              <select
                id="currency"
                value={settings.preferences.currency}
                onChange={(e) =>
                  updatePreference("currency", e.target.value)
                }
              >
                <option value="INR">Indian Rupee (₹)</option>
                <option value="USD">US Dollar ($)</option>
                <option value="EUR">Euro (€)</option>
              </select>
            </div>

            <div className="settings-field">
              <label htmlFor="dateFormat">Date Format</label>
              <select
                id="dateFormat"
                value={settings.preferences.dateFormat}
                onChange={(e) =>
                  updatePreference("dateFormat", e.target.value)
                }
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>

            <div className="settings-field">
              <label htmlFor="tableRows">Table Rows Per Page</label>
              <select
                id="tableRows"
                value={settings.preferences.tableRows}
                onChange={(e) =>
                  updatePreference("tableRows", e.target.value)
                }
              >
                <option value="10">10 Rows</option>
                <option value="25">25 Rows</option>
                <option value="50">50 Rows</option>
              </select>
            </div>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon notification-icon">
              <Bell size={20} />
            </div>

            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which inventory alerts you want enabled.</p>
            </div>
          </div>

          <div className="settings-toggle-list">
            <label className="settings-toggle-row">
              <div>
                <strong>Low Stock Alerts</strong>
                <span>Enable alerts when medicine quantity is low.</span>
              </div>

              <input
                type="checkbox"
                checked={settings.notifications.lowStock}
                onChange={(e) =>
                  updateNotification("lowStock", e.target.checked)
                }
              />
            </label>

            <label className="settings-toggle-row">
              <div>
                <strong>Expiry Alerts</strong>
                <span>Enable alerts for expired and expiring medicines.</span>
              </div>

              <input
                type="checkbox"
                checked={settings.notifications.expiryAlerts}
                onChange={(e) =>
                  updateNotification("expiryAlerts", e.target.checked)
                }
              />
            </label>

            <label className="settings-toggle-row">
              <div>
                <strong>Stock Update Preferences</strong>
                <span>Enable preferences for stock movement updates.</span>
              </div>

              <input
                type="checkbox"
                checked={settings.notifications.stockUpdates}
                onChange={(e) =>
                  updateNotification("stockUpdates", e.target.checked)
                }
              />
            </label>
          </div>

          <p className="settings-note">
            These notification preferences are saved locally. They do not
            send emails or browser notifications.
          </p>
        </section>

        {/* Data Management */}
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon data-icon">
              <Database size={20} />
            </div>

            <div>
              <h2>Data Management</h2>
              <p>Keep a backup of your MedStock information.</p>
            </div>
          </div>

          <div className="settings-backup-row">
            <div>
              <strong>Export Application Backup</strong>
              <span>
                Download medicines, suppliers, transactions and settings
                as a JSON file.
              </span>
            </div>

            <button
              type="button"
              className="settings-secondary-button"
              onClick={exportBackup}
            >
              <Download size={16} />
              Export Backup
            </button>
          </div>
        </section>

        {/* Application Information */}
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon security-icon">
              <ShieldCheck size={20} />
            </div>

            <div>
              <h2>Application Information</h2>
              <p>MedStock application details.</p>
            </div>
          </div>

          <div className="settings-info-list">
            <div>
              <span>Application Name</span>
              <strong>MedStock</strong>
            </div>

            <div>
              <span>Version</span>
              <strong>1.0.0</strong>
            </div>

            <div>
              <span>Platform</span>
              <strong>React.js</strong>
            </div>

            <div>
              <span>Storage</span>
              <strong>Browser LocalStorage</strong>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="settings-actions">
          <button
            type="button"
            className="settings-reset-button"
            onClick={resetSettings}
          >
            <RotateCcw size={16} />
            Reset Settings
          </button>

          <button type="submit" className="settings-save-button">
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
