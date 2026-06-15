import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Trash2, Users, X, MapPin, Briefcase, DollarSign, Mail, Phone, FileText, Edit } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';
import { PageHeader, Modal, Button, LoadingSpinner, Pagination } from '../../components/common';
import '../../styles/Table.css';
import './AlumniMyJobs.css';

export default function AlumniMyJobs() {
  const { jobs, deleteJob, updateJob, applications, updateApplicationStatus, users, isLoading } = useData();
  const [viewingJob, setViewingJob] = useState(null);
  const [editingJob, setEditingJob] = useState(null);
  const [viewingApplicants, setViewingApplicants] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const navigate = useNavigate();
  
  // Filter jobs posted by 'alumni1'
  const myJobs = jobs.filter(job => job.postedBy === 'alumni1');

  // Pagination Logic
  const totalPages = Math.ceil(myJobs.length / itemsPerPage);
  const currentJobs = myJobs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this job listing?')) {
      deleteJob(id);
    }
  };

  const handleEdit = (e, job) => {
    e.stopPropagation();
    setEditingJob({ ...job });
  };

  const handleUpdateJob = (e) => {
    e.preventDefault();
    updateJob(editingJob.id, editingJob);
    setEditingJob(null);
  };

  const handleViewApplicants = (e, job) => {
    e.stopPropagation();
    const jobApplicants = applications.filter(app => app.jobId === job.id);
    setViewingApplicants({ job, list: jobApplicants });
  };

  return (
    <DashboardLayout role="alumni">
      <PageHeader 
        title="My Posted Jobs" 
        subtitle="Manage your job listings and view applicants." 
      />

      <div className="alumni-jobs-container">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl border border-gray-100 min-h-[400px]">
            <LoadingSpinner size="large" />
            <p className="mt-4 text-gray-500 font-medium">Loading your job listings...</p>
          </div>
        ) : myJobs.length === 0 ? (
          <div className="alumni-empty-jobs">
            <Briefcase size={48} className="alumni-empty-icon" />
            <p>You haven't posted any jobs yet.</p>
            <Button 
              onClick={() => navigate('/alumni/post-job')}
            >
              Post Your First Job
            </Button>
          </div>
        ) : (
          <>
            <div className="alumni-jobs-grid">
              {currentJobs.map((job) => (
                <div 
                  key={job.id} 
                  className="alumni-job-card"
                  onClick={() => setViewingJob(job)}
                >
                  <div className="alumni-job-card-content">
                    <div className="alumni-job-card-header">
                      <div className="alumni-job-info-wrapper">
                        <div className="alumni-job-title-group">
                          <h3 className="alumni-my-job-title">{job.title}</h3>
                          <p className="alumni-my-job-company">{job.company}</p>
                        </div>
                      </div>
                      <span className={`alumni-job-status-badge ${job.status.toLowerCase()}`}>
                        {job.status}
                      </span>
                    </div>

                    <div className="alumni-job-description-snippet">
                      <p>{job.description}</p>
                    </div>

                    <div className="alumni-job-details-grid">
                      <div className="alumni-job-detail-tag">
                        <MapPin size={14} className="text-tertiary" />
                        <span>{job.location}</span>
                      </div>
                      <div className="alumni-job-detail-tag">
                        <DollarSign size={14} className="text-tertiary" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="alumni-job-detail-tag">
                        <Briefcase size={14} className="text-tertiary" />
                        <span>{job.type}</span>
                      </div>
                    </div>


                  </div>

                  <div className="alumni-job-card-actions">
                    <div className="alumni-action-group w-full justify-between">
                      <button className="alumni-view-applicants-btn flex-1 justify-center" onClick={(e) => handleViewApplicants(e, job)}>
                        <Users size={16} />
                        <span>View Applicants</span>
                      </button>
                      <div className="flex gap-2">
                        <button className="alumni-icon-action-btn" onClick={(e) => handleEdit(e, job)} title="Edit Job">
                          <Edit size={16} />
                        </button>
                        <button className="alumni-icon-action-btn danger" onClick={(e) => handleDelete(e, job.id)} title="Delete Job">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      {/* Edit Job Modal */}
      <Modal
        isOpen={!!editingJob}
        onClose={() => setEditingJob(null)}
        title="Edit Job Posting"
        size="lg"
        footer={null}
      >
        {editingJob && (
          <form onSubmit={handleUpdateJob} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Job Title</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  value={editingJob.title}
                  onChange={(e) => setEditingJob({ ...editingJob, title: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Company</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  value={editingJob.company}
                  onChange={(e) => setEditingJob({ ...editingJob, company: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Location</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  value={editingJob.location}
                  onChange={(e) => setEditingJob({ ...editingJob, location: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Salary Range</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  value={editingJob.salary}
                  onChange={(e) => setEditingJob({ ...editingJob, salary: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Job Type</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  value={editingJob.type}
                  onChange={(e) => setEditingJob({ ...editingJob, type: e.target.value })}
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Status</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  value={editingJob.status}
                  onChange={(e) => setEditingJob({ ...editingJob, status: e.target.value })}
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Description</label>
              <textarea
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                value={editingJob.description}
                onChange={(e) => setEditingJob({ ...editingJob, description: e.target.value })}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Additional Details</label>
              <textarea
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                value={editingJob.details || ''}
                onChange={(e) => setEditingJob({ ...editingJob, details: e.target.value })}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <Button variant="outline" type="button" onClick={() => setEditingJob(null)}>
                Cancel
              </Button>
              <Button type="submit">
                Save Changes
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* View Job Details Modal */}
      <Modal
        isOpen={!!viewingJob}
        onClose={() => setViewingJob(null)}
        title="Job Details"
        size="lg"
        footer={
          <Button onClick={() => setViewingJob(null)}>Close</Button>
        }
      >
        {viewingJob && (
          <div className="space-y-6">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 pb-6 border-b border-gray-100">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{viewingJob.title}</h3>
                <div className="flex items-center gap-2 text-gray-500 font-medium">
                  <div className="p-1.5 bg-gray-100 rounded-lg">
                    <Briefcase size={18} className="text-gray-600" />
                  </div>
                  <span className="text-lg">{viewingJob.company}</span>
                </div>
              </div>
              <span className={`px-4 py-1.5 rounded-full text-sm font-semibold border shadow-sm ${
                viewingJob.status === 'Approved' ? 'bg-green-50 text-green-700 border-green-200' :
                viewingJob.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                'bg-red-50 text-red-700 border-red-200'
              }`}>
                {viewingJob.status}
              </span>
            </div>
            
            {/* Key Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100 flex flex-col items-center text-center hover:bg-blue-50 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-3 group-hover:scale-110 transition-transform">
                  <MapPin size={20} />
                </div>
                <span className="text-sm text-gray-500 mb-1 font-medium">Location</span>
                <span className="font-semibold text-gray-900">{viewingJob.location}</span>
              </div>
              
              <div className="p-4 bg-purple-50/50 rounded-xl border border-purple-100 flex flex-col items-center text-center hover:bg-purple-50 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-3 group-hover:scale-110 transition-transform">
                  <Briefcase size={20} />
                </div>
                <span className="text-sm text-gray-500 mb-1 font-medium">Job Type</span>
                <span className="font-semibold text-gray-900">{viewingJob.type}</span>
              </div>
              
              <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 flex flex-col items-center text-center hover:bg-emerald-50 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-3 group-hover:scale-110 transition-transform">
                  <DollarSign size={20} />
                </div>
                <span className="text-sm text-gray-500 mb-1 font-medium">Salary Range</span>
                <span className="font-semibold text-gray-900">{viewingJob.salary}</span>
              </div>
            </div>

            {/* Description Section */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
                <FileText size={20} className="text-primary" />
                About the Role
              </h4>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-gray-700 leading-relaxed whitespace-pre-wrap text-base">
                {viewingJob.description}
              </div>
            </div>

            {/* Additional Details Section */}
            {viewingJob.details && (
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
                  <Users size={20} className="text-primary" />
                  Additional Information
                </h4>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-gray-700 leading-relaxed whitespace-pre-wrap text-base">
                  {viewingJob.details}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Applicants Modal */}
      <Modal
        isOpen={!!viewingApplicants}
        onClose={() => setViewingApplicants(null)}
        title={viewingApplicants ? `Applicants for ${viewingApplicants.job.title}` : ''}
        footer={
          <Button variant="outline" onClick={() => setViewingApplicants(null)}>Close</Button>
        }
      >
        <div className="modal-form">
          {viewingApplicants?.list.length === 0 ? (
            <p className="alumni-no-applicants">No applications received yet.</p>
          ) : (
            <div className="alumni-applicants-list">
              {viewingApplicants?.list.map(app => {
                const student = users.find(u => u.id === app.userId);
                return (
                  <div key={app.id} className="alumni-applicant-card">
                    <div className="alumni-applicant-header">
                      <div className="alumni-applicant-info">
                        <div className="alumni-applicant-avatar" style={{ backgroundImage: `url(https://i.pravatar.cc/150?u=${app.userId})` }}></div>
                        <div>
                          <h4 className="alumni-applicant-name">{student ? student.name : `Student ID: ${app.userId}`}</h4>
                          <p className="alumni-applicant-meta">
                            {student ? `${student.dept} • Class of ${student.gradYear}` : `Applied on: ${app.date}`}
                          </p>
                        </div>
                      </div>
                      <div>
                        <select 
                          className="alumni-status-select" 
                          value={app.status}
                          onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                        >
                          <option value="Applied">Applied</option>
                          <option value="Reviewing">Reviewing</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Interviewing">Interviewing</option>
                          <option value="Rejected">Rejected</option>
                          <option value="Offered">Offered</option>
                        </select>
                      </div>
                    </div>

                    {student && (
                      <div className="alumni-applicant-contact">
                        <div className="alumni-contact-item">
                          <Mail size={14} className="text-primary" />
                          <span>{student.email}</span>
                        </div>
                        <div className="alumni-contact-item">
                          <Phone size={14} className="text-primary" />
                          <span>{student.phone || 'N/A'}</span>
                        </div>
                      </div>
                    )}

                    {student?.resumeSummary && (
                      <div className="alumni-applicant-resume">
                        <div className="alumni-resume-header">
                          <FileText size={14} className="text-primary" />
                          <span>Resume Summary</span>
                        </div>
                        <p className="alumni-resume-text">
                          {student.resumeSummary}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Modal>
    </DashboardLayout>
  );
}
