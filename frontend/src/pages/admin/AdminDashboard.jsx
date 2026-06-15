import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useData } from '../../context/DataContext';
import { Button, Modal, Input, PageHeader, LoadingSpinner } from '../../components/common';
import AdminStats from '../../features/admin/components/AdminStats';
import PendingVerifications from '../../features/admin/components/PendingVerifications';
import ShortlistedStudents from '../../features/admin/components/ShortlistedStudents';
import VerifiedAlumni from '../../features/admin/components/VerifiedAlumni';
import RecentJobs from '../../features/admin/components/RecentJobs';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { jobs, applications, users, verifyUser, addJob, updateJob, isLoading } = useData();

  const [showJobModal, setShowJobModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    level: 'Entry Level',
    salary: '',
    description: '',
    tags: ''
  });

  const pendingAlumni = users.filter(u => u.role === 'alumni' && u.status === 'Pending');
  const verifiedAlumni = users.filter(u => u.role === 'alumni' && u.status === 'Verified');
  const shortlistedApps = applications.filter(app => app.status === 'Shortlisted' || app.status === 'Interviewing');
  const activeJobs = jobs.filter(j => j.status === 'Approved');

  const handleJobSubmit = (e) => {
    e.preventDefault();
    const jobData = {
      ...jobForm,
      tags: jobForm.tags.split(',').map(tag => tag.trim()),
      status: 'Approved', // Admin posts are auto-approved
      postedBy: 'admin'
    };

    if (editingJob) {
      updateJob(editingJob.id, jobData);
    } else {
      addJob(jobData);
    }
    closeJobModal();
  };

  const openEditJob = (job) => {
    setEditingJob(job);
    setJobForm({
      title: job.title,
      company: job.company,
      location: job.location || '',
      type: job.type || 'Full-time',
      level: job.level || 'Entry Level',
      salary: job.salary || '',
      description: job.description || '',
      tags: job.tags ? job.tags.join(', ') : ''
    });
    setShowJobModal(true);
  };

  const closeJobModal = () => {
    setShowJobModal(false);
    setEditingJob(null);
    setJobForm({
      title: '',
      company: '',
      location: '',
      type: 'Full-time',
      level: 'Entry Level',
      salary: '',
      description: '',
      tags: ''
    });
  };

  return (
    <DashboardLayout role="admin">
      <PageHeader 
        title="Admin Dashboard" 
        subtitle="Platform overview and moderation tasks."
        actions={
          <Button 
            icon={Plus}
            onClick={() => setShowJobModal(true)} 
          >
            Post New Job
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex flex-col items-center justify-center p-24 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <LoadingSpinner size="large" />
          <p className="mt-4 text-gray-500 font-medium">Loading dashboard data...</p>
        </div>
      ) : (
        <>
          <AdminStats 
            studentCount={users.filter(u => u.role === 'student').length}
            alumniCount={users.filter(u => u.role === 'alumni').length}
            pendingCount={pendingAlumni.length}
            activeJobsCount={activeJobs.length}
          />

          <div className="dashboard-grid">
            <div className="main-column">
              <PendingVerifications pendingAlumni={pendingAlumni} onVerify={verifyUser} />
              <ShortlistedStudents applications={shortlistedApps} users={users} />
            </div>

            <div className="side-column">
              <VerifiedAlumni alumni={verifiedAlumni} />
              <RecentJobs jobs={jobs} onEdit={openEditJob} />
            </div>
          </div>
        </>
      )}
      
      {/* Job Modal */}
      <Modal
        isOpen={showJobModal}
        onClose={closeJobModal}
        title={editingJob ? 'Edit Job Posting' : 'Post New Job'}
        footer={
          <div className="admin-modal-footer">
            <Button variant="ghost" onClick={closeJobModal}>Cancel</Button>
            <Button onClick={handleJobSubmit}>
              {editingJob ? 'Save Changes' : 'Post Job'}
            </Button>
          </div>
        }
      >
        <form className="modal-form" onSubmit={handleJobSubmit}>
          <Input 
            label="Job Title"
            placeholder="e.g. Software Engineer"
            value={jobForm.title}
            onChange={e => setJobForm({...jobForm, title: e.target.value})}
            required
          />
          <Input 
            label="Company"
            placeholder="e.g. Google"
            value={jobForm.company}
            onChange={e => setJobForm({...jobForm, company: e.target.value})}
            required
          />

          <Input 
            label="Location"
            placeholder="e.g. Remote or City, State"
            value={jobForm.location}
            onChange={e => setJobForm({...jobForm, location: e.target.value})}
          />
          <div className="form-group">
            <label className="form-label">Job Type</label>
            <select 
              className="form-input-select"
              value={jobForm.type}
              onChange={e => setJobForm({...jobForm, type: e.target.value})}
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Experience Level</label>
            <select 
              className="form-input-select"
              value={jobForm.level}
              onChange={e => setJobForm({...jobForm, level: e.target.value})}
            >
              <option value="Entry Level">Entry Level</option>
              <option value="Mid Level">Mid Level</option>
              <option value="Senior Level">Senior Level</option>
            </select>
          </div>
          <Input 
            label="Salary Range"
            placeholder="e.g. $100k - $130k"
            value={jobForm.salary}
            onChange={e => setJobForm({...jobForm, salary: e.target.value})}
          />

          <Input 
            label="Description"
            type="textarea"
            rows={4}
            placeholder="Describe the role and requirements..."
            value={jobForm.description}
            onChange={e => setJobForm({...jobForm, description: e.target.value})}
            required
          />

          <Input 
            label="Tags (comma separated)"
            placeholder="e.g. React, Node.js, AWS"
            value={jobForm.tags}
            onChange={e => setJobForm({...jobForm, tags: e.target.value})}
          />
        </form>
      </Modal>
    </DashboardLayout>
  );
}
