import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Bell, Lock, Shield, Eye, Save } from 'lucide-react';
import { PageHeader, Button, Switch } from '../../components/common';
import '../student/StudentDashboard.css';
import './AlumniSettings.css';

export default function AlumniSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    jobAlerts: true,
    profileVisibility: 'Public',
    twoFactorAuth: false
  });

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <DashboardLayout role="alumni">
      <PageHeader 
        title="Account Settings" 
        subtitle="Manage your account preferences and security." 
      />

      <div className="alumni-settings-card">
        <div className="alumni-settings-section">
          <div className="alumni-settings-header">
            <Bell size={20} className="text-primary" />
            <h3 className="alumni-settings-title">Notifications</h3>
          </div>
          
          <div className="alumni-settings-group">
            <Switch 
              label="Email Notifications"
              description="Receive updates about your job postings via email."
              checked={settings.emailNotifications}
              onChange={() => handleToggle('emailNotifications')}
            />
            
            <Switch 
              label="Job Alerts"
              description="Get notified when students apply to your jobs."
              checked={settings.jobAlerts}
              onChange={() => handleToggle('jobAlerts')}
            />
          </div>
        </div>

        <div className="alumni-settings-section">
          <div className="alumni-settings-header">
            <Eye size={20} className="text-primary" />
            <h3 className="alumni-settings-title">Privacy</h3>
          </div>
          
          <div className="alumni-setting-item">
            <div>
              <p className="alumni-setting-label">Profile Visibility</p>
              <p className="alumni-setting-description">Control who can see your professional profile.</p>
            </div>
            <select 
              className="form-input alumni-visibility-select" 
              value={settings.profileVisibility}
              onChange={(e) => setSettings({...settings, profileVisibility: e.target.value})}
            >
              <option>Public</option>
              <option>Students Only</option>
              <option>Private</option>
            </select>
          </div>
        </div>

        <div className="alumni-settings-section">
          <div className="alumni-settings-header">
            <Shield size={20} className="text-primary" />
            <h3 className="alumni-settings-title">Security</h3>
          </div>
          
          <div className="alumni-settings-group">
            <Switch 
              label="Two-Factor Authentication"
              description="Add an extra layer of security to your account."
              checked={settings.twoFactorAuth}
              onChange={() => handleToggle('twoFactorAuth')}
            />
            
            <Button variant="outline" icon={Lock}>
              Change Password
            </Button>
          </div>
        </div>

        <div className="alumni-settings-footer">
          <Button onClick={handleSave} icon={Save}>
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
