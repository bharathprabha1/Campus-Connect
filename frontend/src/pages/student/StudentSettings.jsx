import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Bell, Lock, Eye, Globe, Save } from 'lucide-react';
import { PageHeader, Button, Switch } from '../../components/common';
import './StudentSettings.css';

export default function StudentSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    profileVisibility: 'public',
    darkMode: false,
    language: 'en'
  });

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <DashboardLayout role="student">
      <PageHeader 
        title="Settings" 
        subtitle="Manage your preferences and account settings." 
      />

      <div className="student-settings-container">
        <div className="settings-section-card">
          <div className="settings-section-header">
            <Bell size={20} className="text-primary" />
            <h3 className="settings-section-title">Notifications</h3>
          </div>
          
          <div className="settings-group">
            <Switch 
              label="Email Notifications"
              description="Receive updates about your job applications via email."
              checked={settings.emailNotifications}
              onChange={() => handleToggle('emailNotifications')}
            />

            <Switch 
              label="Push Notifications"
              description="Get real-time alerts on your device."
              checked={settings.pushNotifications}
              onChange={() => handleToggle('pushNotifications')}
            />
          </div>
        </div>

        <div className="settings-section-card">
          <div className="settings-section-header">
            <Eye size={20} className="text-primary" />
            <h3 className="settings-section-title">Privacy & Security</h3>
          </div>
          
          <div className="settings-group">
            <div className="settings-item">
              <div>
                <p className="settings-label">Profile Visibility</p>
                <p className="settings-description">Control who can see your profile information.</p>
              </div>
              <select 
                className="form-input settings-select" 
                value={settings.profileVisibility}
                onChange={(e) => handleChange('profileVisibility', e.target.value)}
              >
                <option value="public">Public</option>
                <option value="alumni">Alumni Only</option>
                <option value="private">Private</option>
              </select>
            </div>

            <div className="settings-item">
              <div>
                <p className="settings-label">Change Password</p>
                <p className="settings-description">Update your account password.</p>
              </div>
              <Button variant="outline" size="sm">Update</Button>
            </div>
          </div>
        </div>

        <div className="settings-section-card">
          <div className="settings-section-header">
            <Globe size={20} className="text-primary" />
            <h3 className="settings-section-title">Preferences</h3>
          </div>
          
          <div className="settings-group">
            <div className="settings-item">
              <div>
                <p className="settings-label">Language</p>
                <p className="settings-description">Select your preferred language.</p>
              </div>
              <select 
                className="form-input settings-select" 
                value={settings.language}
                onChange={(e) => handleChange('language', e.target.value)}
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </select>
            </div>
          </div>
        </div>

        <div className="settings-footer">
          <Button onClick={handleSave} icon={Save}>
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
