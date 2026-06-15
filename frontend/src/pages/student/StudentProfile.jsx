import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { 
  User, Mail, Phone, MapPin, Linkedin, Github, 
  Plus, Edit2, Trash2, FileText, Download, X 
} from 'lucide-react';
import { Modal, Input, Button } from '../../components/common';
import './StudentProfile.css';

export default function StudentProfile() {
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [showBasicModal, setShowBasicModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  
  // State for editing
  const [editingProject, setEditingProject] = useState(null);
  const [editingSkill, setEditingSkill] = useState(null);
  
  // Data State
  const [basicInfo, setBasicInfo] = useState({
    name: 'Alex Morgan',
    dept: 'Computer Science',
    year: 'Final Year',
    email: 'alex.morgan@uni.edu',
    phone: '+1 234 567 890',
    location: 'San Francisco, CA',
    linkedin: 'https://linkedin.com/in/alexmorgan',
    github: 'https://github.com/alexmorgan'
  });
  const [aboutMe, setAboutMe] = useState(`Passionate Computer Science student with a focus on Full Stack Development and Artificial Intelligence. 
Experienced in building scalable web applications and eager to leverage skills in a challenging role. 
Quick learner and team player with a strong foundation in algorithms and data structures.`);
  const [skills, setSkills] = useState(['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git', 'AWS', 'Docker']);
  const [education, setEducation] = useState([
    {
      id: 1,
      degree: 'Bachelor of Technology in Computer Science',
      school: 'University of Technology',
      year: '2021 - 2025',
      grade: 'CGPA: 8.5/10'
    },
    {
      id: 2,
      degree: 'High School Diploma',
      school: 'City High School',
      year: '2019 - 2021',
      grade: 'Grade: A+'
    }
  ]);
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'E-Commerce API',
      description: 'RESTful API built with Node.js and Express for a multi-vendor marketplace featuring auth & payments.',
      tech: ['Node.js', 'MongoDB', 'Express']
    },
    {
      id: 2,
      title: 'AI Chatbot',
      description: 'Customer support bot using Python and NLP libraries integrated with Slack workspace.',
      tech: ['Python', 'NLP', 'Slack API']
    }
  ]);

  // Form States
  const [newSkill, setNewSkill] = useState('');
  const [projectForm, setProjectForm] = useState({ title: '', description: '', tech: '', demoUrl: '', sourceUrl: '' });
  const [aboutForm, setAboutForm] = useState('');
  const [basicForm, setBasicForm] = useState({ ...basicInfo });

  // Handlers
  const handleUpdateBasic = (e) => {
    e.preventDefault();
    setBasicInfo(basicForm);
    setShowBasicModal(false);
  };
  const handleUpdateAbout = (e) => {
    e.preventDefault();
    setAboutMe(aboutForm);
    setShowAboutModal(false);
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim()) {
      if (editingSkill) {
        setSkills(skills.map(s => s === editingSkill ? newSkill.trim() : s));
      } else {
        setSkills([...skills, newSkill.trim()]);
      }
      setNewSkill('');
      setEditingSkill(null);
      setShowSkillModal(false);
    }
  };

  const handleAddEducation = (e) => {
    e.preventDefault();
    if (editingEducation) {
      setEducation(education.map(edu => edu.id === editingEducation.id ? { ...eduForm, id: edu.id } : edu));
    } else {
      setEducation([...education, { ...eduForm, id: Date.now() }]);
    }
    setEduForm({ degree: '', school: '', year: '', grade: '' });
    setEditingEducation(null);
    setShowEducationModal(false);
  };

  const openEditEducation = (edu) => {
    setEditingEducation(edu);
    setEduForm({ degree: edu.degree, school: edu.school, year: edu.year, grade: edu.grade });
    setShowEducationModal(true);
  };

  const deleteEducation = (id) => {
    if (window.confirm('Are you sure you want to delete this education entry?')) {
      setEducation(education.filter(edu => edu.id !== id));
    }
  };

  const openEditSkill = (skill) => {
    setEditingSkill(skill);
    setNewSkill(skill);
    setShowSkillModal(true);
  };

  const deleteSkill = (skillToDelete) => {
    if (window.confirm(`Are you sure you want to delete ${skillToDelete}?`)) {
      setSkills(skills.filter(skill => skill !== skillToDelete));
    }
  };

  const clearAllSkills = () => {
    if (window.confirm('Are you sure you want to delete all skills?')) {
      setSkills([]);
    }
  };

  const clearAllEducation = () => {
    if (window.confirm('Are you sure you want to delete all education entries?')) {
      setEducation([]);
    }
  };

  const clearAllProjects = () => {
    if (window.confirm('Are you sure you want to delete all projects?')) {
      setProjects([]);
    }
  };

  const closeEducationModal = () => {
    setShowEducationModal(false);
    setEditingEducation(null);
    setEduForm({ degree: '', school: '', year: '', grade: '' });
  };

  const closeSkillModal = () => {
    setShowSkillModal(false);
    setEditingSkill(null);
    setNewSkill('');
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();
    const techArray = projectForm.tech.split(',').map(t => t.trim()).filter(t => t);
    
    if (editingProject) {
      setProjects(projects.map(p => p.id === editingProject.id ? {
        ...editingProject,
        ...projectForm,
        tech: techArray
      } : p));
    } else {
      setProjects([...projects, {
        id: Date.now(),
        ...projectForm,
        tech: techArray
      }]);
    }
    
    closeProjectModal();
  };

  const openEditProject = (project) => {
    setEditingProject(project);
    setProjectForm({
      title: project.title,
      description: project.description,
      tech: project.tech.join(', '),
      demoUrl: project.demoUrl || '',
      sourceUrl: project.sourceUrl || ''
    });
    setShowProjectModal(true);
  };

  const deleteProject = (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const closeProjectModal = () => {
    setShowProjectModal(false);
    setEditingProject(null);
    setProjectForm({ title: '', description: '', tech: '', demoUrl: '', sourceUrl: '' });
  };

  return (
    <DashboardLayout role="student">
      <div className="profile-header-bg"></div>
      
      <div className="profile-content-wrapper">
        <div className="profile-sidebar">
          <div className="profile-sidebar-info">
            <div className="profile-avatar-container">
              <div className="profile-avatar-xl" style={{ backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuDffzVtYrnJdIUadTkz8W9gUnz1drz9o1Q9Dr9jCVkRgbRp8vCiM7xFjsIyLlNOo0Tho8C01SaYSa2otpPauvXfzzZjAf9zDHXxGkXhG1L1NR3UvhDx1VNliJUZY_J4csr2K3Y89UkcgTsZOYkrAeQNrd13gMJxkOoVMQRrx7Zg-lV_uV-9iT13KIOrP5j4XUPAaVjuXD4AKafrSmaslPaayTqB1yMSbYKhvnVNh_YEhGbk7spYCuvxWTzvUNjCX_MooLdTLiEGldE)' }}></div>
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
            <p className="sidebar-role">{basicInfo.dept} • {basicInfo.year}</p>
            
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

            <button className="resume-btn">
              <Download size={18} />
              Download Resume
            </button>
          </div>
        </div>

        <div className="profile-main">
          <div className="profile-section">
            <div className="section-header">
              <h3 className="section-title">About Me</h3>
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
            <p className="section-text">
              {aboutMe}
            </p>
          </div>

          <div className="profile-section">
            <div className="section-header">
              <h3 className="section-title">Education</h3>
            </div>
            <div className="education-list">
              {education.map(edu => (
                <div key={edu.id} className="education-item">
                  <div className="edu-icon"><User size={20} /></div>
                  <div className="edu-details">
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <p className="edu-school">{edu.school}</p>
                    <p className="edu-year">{edu.year} • {edu.grade}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="profile-section skills-section">
            <div className="section-header">
              <h3 className="section-title">Skills</h3>
              <div className="section-header-actions">
                {skills.length > 0 && (
                  <button className="edit-btn" onClick={clearAllSkills} title="Clear All Skills">
                    <Trash2 size={14} />
                  </button>
                )}
                <button className="edit-btn" onClick={() => {
                  setEditingSkill(null);
                  setNewSkill('');
                  setShowSkillModal(true);
                }}>
                  <Plus size={14} />
                  <span>Add Skill</span>
                </button>
              </div>
            </div>
            <div className="skills-grid">
              {skills.map(skill => (
                <span key={skill} className="skill-pill">
                  {skill}
                  <div className="skill-actions">
                    <button className="skill-action-btn" onClick={() => openEditSkill(skill)}><Edit2 size={10} /></button>
                    <button className="skill-action-btn delete" onClick={() => deleteSkill(skill)}><Trash2 size={10} /></button>
                  </div>
                </span>
              ))}
            </div>
          </div>

          <div className="profile-section">
            <div className="section-header">
              <h3 className="section-title">Projects</h3>
              <div className="section-header-actions">
                {projects.length > 0 && (
                  <button className="edit-btn" onClick={clearAllProjects} title="Clear All Projects">
                    <Trash2 size={14} />
                  </button>
                )}
                <button className="edit-btn" onClick={() => setShowProjectModal(true)}>
                  <Plus size={14} />
                  <span>Add Project</span>
                </button>
              </div>
            </div>
            <div className="projects-list">
              {projects.map(project => (
                <div key={project.id} className="project-item">
                  <div className="project-header">
                    <h4 className="project-name">{project.title}</h4>
                    <div className="project-actions">
                      <button className="action-icon" onClick={() => openEditProject(project)}><Edit2 size={14} /></button>
                      <button className="action-icon delete" onClick={() => deleteProject(project.id)}><Trash2 size={14} /></button>
                    </div>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-links">
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="project-link demo">
                        <Linkedin size={14} /> Live Demo
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="project-link source">
                        <Github size={14} /> Source Code
                      </a>
                    )}
                  </div>
                  <div className="project-tech">
                    {project.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* About Me Modal */}
      <Modal
        isOpen={showAboutModal}
        onClose={() => setShowAboutModal(false)}
        title="Edit About Me"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowAboutModal(false)}>Cancel</Button>
            <Button onClick={handleUpdateAbout}>Save Changes</Button>
          </>
        }
      >
        <div className="form-group">
          <label className="form-label">Bio</label>
          <textarea 
            className="form-input" 
            rows={6} 
            placeholder="Tell us about yourself..."
            value={aboutForm}
            onChange={e => setAboutForm(e.target.value)}
            required
          ></textarea>
        </div>
      </Modal>

      {/* Project Modal */}
      <Modal
        isOpen={showProjectModal}
        onClose={closeProjectModal}
        title={editingProject ? 'Edit Project' : 'Add New Project'}
        footer={
          <>
            <Button variant="outline" onClick={closeProjectModal}>Cancel</Button>
            <Button onClick={handleProjectSubmit}>{editingProject ? 'Save Changes' : 'Add Project'}</Button>
          </>
        }
      >
        <div className="form-group">
          <Input 
            label="Project Title"
            placeholder="e.g. E-Commerce App"
            value={projectForm.title}
            onChange={e => setProjectForm({...projectForm, title: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea 
            className="form-input" 
            rows={4} 
            placeholder="Describe your project..."
            value={projectForm.description}
            onChange={e => setProjectForm({...projectForm, description: e.target.value})}
            required
          ></textarea>
        </div>
        <div className="form-group">
          <Input 
            label="Technologies Used"
            placeholder="e.g. React, Node.js (comma separated)"
            value={projectForm.tech}
            onChange={e => setProjectForm({...projectForm, tech: e.target.value})}
          />
        </div>
        <div className="form-group">
          <Input 
            label="Live Demo URL (Optional)"
            placeholder="https://demo.example.com"
            value={projectForm.demoUrl}
            onChange={e => setProjectForm({...projectForm, demoUrl: e.target.value})}
          />
        </div>
        <div className="form-group">
          <Input 
            label="Source Code URL (Optional)"
            placeholder="https://github.com/..."
            value={projectForm.sourceUrl}
            onChange={e => setProjectForm({...projectForm, sourceUrl: e.target.value})}
          />
        </div>
      </Modal>

      {/* Skills Modal */}
      <Modal
        isOpen={showSkillModal}
        onClose={closeSkillModal}
        title={editingSkill ? 'Edit Skill' : 'Add Skill'}
        footer={
          <>
            <Button variant="outline" onClick={closeSkillModal}>Cancel</Button>
            <Button onClick={handleAddSkill}>{editingSkill ? 'Save Changes' : 'Add Skill'}</Button>
          </>
        }
      >
        <div className="form-group">
          <Input 
            label="Skill Name"
            placeholder="e.g. TypeScript"
            value={newSkill}
            onChange={e => setNewSkill(e.target.value)}
            required
          />
        </div>
      </Modal>

      {/* Basic Info Modal */}
      <Modal
        isOpen={showBasicModal}
        onClose={() => setShowBasicModal(false)}
        title="Edit Profile Information"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowBasicModal(false)}>Cancel</Button>
            <Button onClick={handleUpdateBasic}>Save Changes</Button>
          </>
        }
      >
        <div className="form-group">
          <Input 
            label="Full Name"
            value={basicForm.name}
            onChange={e => setBasicForm({...basicForm, name: e.target.value})}
            required
          />
        </div>
        <div className="form-grid-2">
          <div className="form-group">
            <Input 
              label="Department"
              value={basicForm.dept}
              onChange={e => setBasicForm({...basicForm, dept: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <Input 
              label="Year"
              value={basicForm.year}
              onChange={e => setBasicForm({...basicForm, year: e.target.value})}
              required
            />
          </div>
        </div>
        <div className="form-group">
          <Input 
            type="email"
            label="Email"
            value={basicForm.email}
            onChange={e => setBasicForm({...basicForm, email: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <Input 
            label="Phone"
            value={basicForm.phone}
            onChange={e => setBasicForm({...basicForm, phone: e.target.value})}
          />
        </div>
        <div className="form-group">
          <Input 
            label="Location"
            value={basicForm.location}
            onChange={e => setBasicForm({...basicForm, location: e.target.value})}
          />
        </div>
        <div className="form-group">
          <Input 
            type="url"
            label="LinkedIn URL"
            placeholder="https://linkedin.com/in/..."
            value={basicForm.linkedin}
            onChange={e => setBasicForm({...basicForm, linkedin: e.target.value})}
          />
        </div>
        <div className="form-group">
          <Input 
            type="url"
            label="GitHub URL"
            placeholder="https://github.com/..."
            value={basicForm.github}
            onChange={e => setBasicForm({...basicForm, github: e.target.value})}
          />
        </div>
      </Modal>
    </DashboardLayout>
  );
}
