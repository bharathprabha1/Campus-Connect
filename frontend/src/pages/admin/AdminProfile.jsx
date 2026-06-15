import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { 
  User, Mail, Phone, MapPin, Linkedin, Github, 
  Edit2, X, Shield, Lock, Plus, Trash2
} from 'lucide-react';
import { Modal, Input, Button } from '../../components/common';
import './AdminProfile.css';

export default function AdminProfile() {
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showBasicModal, setShowBasicModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);

  const [editingPermission, setEditingPermission] = useState(null);

  // Data State
  const [basicInfo, setBasicInfo] = useState({
    name: 'Admin User',
    role: 'Management Console Administrator',
    email: 'admin@portal.edu',
    phone: '+1 800 ADMIN',
    location: 'University Campus, HQ',
    linkedin: 'https://linkedin.com/in/admin',
    github: 'https://github.com/admin'
  });

  const [aboutMe, setAboutMe] = useState(`System Administrator for the University Placement Portal. 
Responsible for managing user verifications, job moderation, and platform stability. 
Ensuring a seamless experience for students and alumni while maintaining data integrity and security.`);

  const [permissions, setPermissions] = useState([
    {
      id: 1,
      title: 'Full Access Control',
      description: 'User Management & Verifications'
    },
    {
      id: 2,
      title: 'Content Moderation',
      description: 'Job Postings & Event Management'
    }
  ]);

  // Form States
  const [aboutForm, setAboutForm] = useState('');
  const [basicForm, setBasicForm] = useState({ ...basicInfo });
  const [permissionForm, setPermissionForm] = useState({ title: '', description: '' });

  // Handlers
  const handleUpdateAbout = (e) => {
    e.preventDefault();
    setAboutMe(aboutForm);
    setShowAboutModal(false);
  };

  const handleUpdateBasic = (e) => {
    e.preventDefault();
    setBasicInfo(basicForm);
    setShowBasicModal(false);
  };

  const handlePermissionSubmit = (e) => {
    e.preventDefault();
    if (editingPermission) {
      setPermissions(permissions.map(p => p.id === editingPermission.id ? { ...permissionForm, id: p.id } : p));
    } else {
      setPermissions([...permissions, { ...permissionForm, id: Date.now() }]);
    }
    closePermissionModal();
  };

  const openEditPermission = (permission) => {
    setEditingPermission(permission);
    setPermissionForm({ title: permission.title, description: permission.description });
    setShowPermissionModal(true);
  };

  const deletePermission = (id) => {
    if (window.confirm('Remove this permission?')) {
      setPermissions(permissions.filter(p => p.id !== id));
    }
  };

  const closePermissionModal = () => {
    setShowPermissionModal(false);
    setEditingPermission(null);
    setPermissionForm({ title: '', description: '' });
  };

  return (
    <DashboardLayout role="admin">
      <div className="profile-header-bg admin-profile-header-bg"></div>
      
      <div className="profile-content-wrapper">
        <div className="profile-sidebar">
          <div className="profile-sidebar-info">
            <div className="profile-avatar-container">
              <div className="profile-avatar-xl admin-profile-avatar-xl"></div>
              <button 
                className="edit-avatar-btn" 
                onClick={() => {
                  setBasicForm({ ...basicInfo });
                  setShowBasicModal(true);
                }}
              >
                <Edit2 size={16} />
              </button>
            </div>
            
            <h2 className="sidebar-name">{basicInfo.name}</h2>
            <p className="sidebar-role">{basicInfo.role}</p>
            
            <div className="sidebar-contact">
              <div className="contact-item">
                <Mail size={16} />
                <span>{basicInfo.email}</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>{basicInfo.phone}</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>{basicInfo.location}</span>
              </div>
            </div>

            <div className="sidebar-social">
              <a href={basicInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn"><Linkedin size={20} /></a>
              <a href={basicInfo.github} target="_blank" rel="noopener noreferrer" className="social-btn"><Github size={20} /></a>
              <a href="#" className="social-btn"><User size={20} /></a>
            </div>
          </div>
        </div>

        <div className="profile-main">
          <div className="profile-section">
            <div className="section-header">
              <h3 className="section-title">Professional Bio</h3>
              <button 
                className="edit-btn" 
                onClick={() => {
                  setAboutForm(aboutMe);
                  setShowAboutModal(true);
                }}
              >
                <Edit2 size={14} />
                <span>Edit Bio</span>
              </button>
            </div>
            <p className="section-text admin-profile-section-text">
              {aboutMe}
            </p>
          </div>

          <div className="profile-section">
            <div className="section-header">
              <h3 className="section-title">Experience & Permissions</h3>
              <button className="edit-btn" onClick={() => setShowPermissionModal(true)}>
                <Plus size={14} />
                <span>Add Permission</span>
              </button>
            </div>
            <div className="education-list">
              {permissions.map(perm => (
                <div key={perm.id} className="education-item">
                  <div className="edu-icon admin-profile-edu-icon"><Shield size={20} /></div>
                  <div className="edu-details">
                    <h4 className="edu-degree">{perm.title}</h4>
                    <p className="edu-school">{perm.description}</p>
                  </div>
                  <div className="project-actions admin-profile-project-actions">
                    <button className="action-icon" onClick={() => openEditPermission(perm)}><Edit2 size={14} /></button>
                    <button className="action-icon delete" onClick={() => deletePermission(perm.id)}><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="profile-section">
            <div className="section-header">
              <h3 className="section-title">Education & Certifications</h3>
            </div>
            <div className="education-list">
              <div className="education-item">
                <div className="edu-icon admin-profile-edu-icon"><User size={20} /></div>
                <div className="edu-details">
                  <h4 className="edu-degree">Certified System Administrator</h4>
                  <p className="edu-school">Global Tech Institute</p>
                  <p className="edu-year">2022</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Basic Info Modal */}
      <Modal
        isOpen={showBasicModal}
        onClose={() => setShowBasicModal(false)}
        title="Edit Admin Information"
        footer={
          <div className="modal-footer">
            <Button variant="ghost" onClick={() => setShowBasicModal(false)}>Cancel</Button>
            <Button onClick={handleUpdateBasic}>Save Changes</Button>
          </div>
        }
      >
        <form className="modal-form" onSubmit={handleUpdateBasic}>
          <Input 
            label="Full Name"
            value={basicForm.name}
            onChange={e => setBasicForm({...basicForm, name: e.target.value})}
            required
          />
          <Input 
            label="Role Title"
            value={basicForm.role}
            onChange={e => setBasicForm({...basicForm, role: e.target.value})}
            required
          />
          <Input 
            label="Admin Email"
            type="email"
            value={basicForm.email}
            onChange={e => setBasicForm({...basicForm, email: e.target.value})}
            required
          />
          <Input 
            label="Phone"
            value={basicForm.phone}
            onChange={e => setBasicForm({...basicForm, phone: e.target.value})}
          />
          <Input 
            label="Location"
            value={basicForm.location}
            onChange={e => setBasicForm({...basicForm, location: e.target.value})}
          />
          <Input 
            label="LinkedIn URL"
            type="url"
            value={basicForm.linkedin}
            onChange={e => setBasicForm({...basicForm, linkedin: e.target.value})}
            placeholder="https://linkedin.com/in/..."
          />
          <Input 
            label="GitHub URL"
            type="url"
            value={basicForm.github}
            onChange={e => setBasicForm({...basicForm, github: e.target.value})}
            placeholder="https://github.com/..."
          />
        </form>
      </Modal>

      {/* About Me Modal */}
      <Modal
        isOpen={showAboutModal}
        onClose={() => setShowAboutModal(false)}
        title="Edit Administrative Bio"
        footer={
          <div className="modal-footer">
            <Button variant="ghost" onClick={() => setShowAboutModal(false)}>Cancel</Button>
            <Button onClick={handleUpdateAbout}>Save Changes</Button>
          </div>
        }
      >
        <form className="modal-form" onSubmit={handleUpdateAbout}>
          <Input 
            label="Bio"
            type="textarea"
            rows={6} 
            placeholder="Describe your administrative responsibilities..."
            value={aboutForm}
            onChange={e => setAboutForm(e.target.value)}
            required
          />
        </form>
      </Modal>

      {/* Permission Modal */}
      <Modal
        isOpen={showPermissionModal}
        onClose={closePermissionModal}
        title={editingPermission ? 'Edit Permission' : 'Add Permission'}
        footer={
          <div className="modal-footer">
            <Button variant="ghost" onClick={closePermissionModal}>Cancel</Button>
            <Button onClick={handlePermissionSubmit}>
              {editingPermission ? 'Save Changes' : 'Add Permission'}
            </Button>
          </div>
        }
      >
        <form className="modal-form" onSubmit={handlePermissionSubmit}>
          <Input 
            label="Permission Title"
            value={permissionForm.title}
            onChange={e => setPermissionForm({...permissionForm, title: e.target.value})}
            required
          />
          <Input 
            label="Description"
            value={permissionForm.description}
            onChange={e => setPermissionForm({...permissionForm, description: e.target.value})}
            required
          />
        </form>
      </Modal>
    </DashboardLayout>
  );
}
