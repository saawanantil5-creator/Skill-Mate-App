import React, { useState, useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { Moon, Sun } from "lucide-react";
import "../styles/settings.css";

const SettingsPage = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    messageNotifications: true,
    projectNotifications: true,
  });

  const handleSettingChange = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your SkillMate preferences</p>
      </div>

      <div className="settings-container">
        {/* Account Settings */}
        <div className="settings-section">
          <h2>Account</h2>
          <button className="settings-item">
            <span>Change Email</span>
            <span className="chevron">›</span>
          </button>
          <button className="settings-item">
            <span>Change Password</span>
            <span className="chevron">›</span>
          </button>
        </div>

        {/* Profile Settings */}
        <div className="settings-section">
          <h2>Profile</h2>
          <button className="settings-item">
            <span>Edit Profile</span>
            <span className="chevron">›</span>
          </button>
          <button className="settings-item">
            <span>Manage Skills</span>
            <span className="chevron">›</span>
          </button>
        </div>

        {/* Notifications */}
        <div className="settings-section">
          <h2>Notifications</h2>
          <div className="settings-item toggle-item">
            <span>Email Notifications</span>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={() => handleSettingChange("emailNotifications")}
              />
              <span className="slider"></span>
            </label>
          </div>
          <div className="settings-item toggle-item">
            <span>Message Notifications</span>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.messageNotifications}
                onChange={() => handleSettingChange("messageNotifications")}
              />
              <span className="slider"></span>
            </label>
          </div>
          <div className="settings-item toggle-item">
            <span>Project Notifications</span>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.projectNotifications}
                onChange={() => handleSettingChange("projectNotifications")}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Appearance */}
        <div className="settings-section">
          <h2>Appearance</h2>
          <div className="settings-item toggle-item">
            <span>Dark Mode</span>
            <label className="toggle" onClick={toggleTheme}>
              <input type="checkbox" checked={darkMode} readOnly />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="settings-section danger-zone">
          <h2>Danger Zone</h2>
          <button className="settings-item danger">
            <span>Delete Account</span>
            <span className="chevron">›</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
