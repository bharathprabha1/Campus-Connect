import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Check, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { PageHeader, SearchInput, Table, Modal, Badge, Button, LoadingSpinner } from '../../components/common';
import '../../styles/Table.css';
import './AdminJobs.css';

export default function AdminJobs() {
  const { jobs, updateJobStatus, isLoading } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleShowDetails = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || job.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Sort jobs: Pending first
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (a.status === 'Pending' && b.status !== 'Pending') return -1;
    if (a.status !== 'Pending' && b.status === 'Pending') return 1;
    return 0;
  });

  // Pagination Logic
  const totalPages = Math.ceil(sortedJobs.length / itemsPerPage);
  const currentJobs = sortedJobs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const headers = ['Job Title', 'Company', 'Posted By', 'Date Posted', 'Status', 'Actions'];

  const renderRow = (job) => (
    <tr key={job.id}>
      <td className="admin-jobs-title-cell">{job.title}</td>
      <td>{job.company}</td>
      <td>{job.postedBy}</td>
      <td>{job.posted}</td>
      <td>
        <Badge variant={job.status}>{job.status}</Badge>
      </td>
      <td>
        <div className="action-btn-group">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleShowDetails(job)}
          >
            Details
          </Button>
          {job.status === 'Pending' && (
            <>
              <Button 
                size="sm" 
                onClick={() => updateJobStatus(job.id, 'Approved')}
              >
                Approve
              </Button>
              <Button 
                variant="danger" 
                size="sm" 
                onClick={() => updateJobStatus(job.id, 'Rejected')}
              >
                Reject
              </Button>
            </>
          )}
        </div>
      </td>
    </tr>
  );

  return (
    <DashboardLayout role="admin">
      <PageHeader 
        title="Job Moderation" 
        subtitle="Review and approve job postings from alumni." 
      />

      <div className="admin-jobs-section-card">
        <div className="admin-jobs-section-header">
          <SearchInput 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search jobs or companies..."
          />
          <div className="filter-group">
            <select 
              className="filter-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12">
            <LoadingSpinner size="large" />
            <p className="mt-4 text-gray-500 font-medium">Loading job listings...</p>
          </div>
        ) : (
          <Table 
            headers={headers}
            data={currentJobs}
            renderRow={renderRow}
            emptyMessage="No jobs found matching your criteria."
            pagination={{
              currentPage,
              totalPages,
              onPageChange: setCurrentPage
            }}
          />
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Job Details"
        size="lg"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Close</Button>
            {selectedJob?.status === 'Pending' && (
              <>
                <Button 
                  variant="danger" 
                  onClick={() => {
                    updateJobStatus(selectedJob.id, 'Rejected');
                    setIsModalOpen(false);
                  }}
                >
                  Reject
                </Button>
                <Button 
                  onClick={() => {
                    updateJobStatus(selectedJob.id, 'Approved');
                    setIsModalOpen(false);
                  }}
                >
                  Approve
                </Button>
              </>
            )}
          </div>
        }
      >
        {selectedJob && (
          <div className="job-details-modal">
            <div className="job-details-header">
              <div className="job-details-main">
                <h2 className="text-xl font-bold">{selectedJob.title}</h2>
                <p className="text-gray-600 font-medium">{selectedJob.company} • {selectedJob.location}</p>
              </div>
              <Badge variant={selectedJob.status}>{selectedJob.status}</Badge>
            </div>
            
            <div className="job-details-grid">
              <div className="detail-item">
                <span className="detail-label">Type</span>
                <span className="detail-value">{selectedJob.type}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Level</span>
                <span className="detail-value">{selectedJob.level}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Salary</span>
                <span className="detail-value">{selectedJob.salary}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Posted</span>
                <span className="detail-value">{selectedJob.posted}</span>
              </div>
            </div>

            <div className="job-details-content">
              <h3 className="font-bold mb-2">Description</h3>
              <p className="text-gray-700 mb-4">{selectedJob.description}</p>
              
              <h3 className="font-bold mb-2">Requirements & Details</h3>
              <p className="text-gray-700 mb-4">{selectedJob.details}</p>
              
              <h3 className="font-bold mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {selectedJob.tags.map(tag => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
