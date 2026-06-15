import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Bell, Lock, Eye, Globe, Save, Shield } from 'lucide-react';
import { PageHeader, Button, Switch } from '../../components/common';
import './AdminSettings.css';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    systemAlerts: true,
    twoFactorAuth: true,
    maintenanceMode: false,
    autoApproveAlumni: false
  });

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    alert('Admin settings saved successfully!');
  };

  return (
    <DashboardLayout role="admin">
      <PageHeader 
        title="Admin Settings" 
        subtitle="Configure system-wide settings and preferences." 
      />

      <div className="settings-container">
        <div className="settings-card">
          <div className="settings-card-header">
            <Shield size={20} className="text-primary" />
            <h3 className="settings-card-title">System Configuration</h3>
          </div>
          
          <div className="settings-group">
            <Switch 
              label="Auto-Approve Alumni"
              description="Automatically verify alumni registrations based on email domain."
              checked={settings.autoApproveAlumni}
              onChange={() => handleToggle('autoApproveAlumni')}
            />

            <Switch 
              label="Maintenance Mode"
              description="Temporarily disable access for non-admin users."
              checked={settings.maintenanceMode}
              onChange={() => handleToggle('maintenanceMode')}
            />
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-card-header">
            <Lock size={20} className="text-primary" />
            <h3 className="settings-card-title">Security</h3>
          </div>
          
          <div className="settings-group">
            <Switch 
              label="Two-Factor Authentication"
              description="Require 2FA for all admin accounts."
              checked={settings.twoFactorAuth}
              onChange={() => handleToggle('twoFactorAuth')}
            />
          </div>
        </div>

        <div className="settings-actions">
          <Button onClick={handleSave} icon={Save}>
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
