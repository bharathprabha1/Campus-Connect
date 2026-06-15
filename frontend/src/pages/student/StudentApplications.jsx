import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useData } from '../../context/DataContext';
import { X, MapPin, DollarSign, Briefcase } from 'lucide-react';
import { PageHeader, Table, Modal, Button, LoadingSpinner } from '../../components/common';
import '../../styles/Table.css';
import './StudentApplications.css';

export default function StudentApplications() {
  const { applications, jobs, isLoading } = useData();
  const [selectedApp, setSelectedApp] = useState(null);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Interviewing': return 'status-badge active';
      case 'Applied': return 'status-badge pending';
      case 'Rejected': return 'status-badge rejected';
      case 'Offer': return 'status-badge verified';
      default: return 'status-badge';
    }
  };

  const handleViewDetails = (app) => {
    // Find the full job details
    const jobDetails = jobs.find(j => j.id === app.jobId);
    setSelectedApp({ ...app, jobDetails });
  };

  const columns = [
    { header: 'Company', accessor: 'company', className: 'font-semibold' },
    { header: 'Role', accessor: 'role' },
    { header: 'Date Applied', accessor: 'date' },
    {
      header: 'Status',
      render: (app) => (
        <span className={getStatusBadge(app.status)}>{app.status}</span>
      )
    },
    {
      header: 'Actions',
      render: (app) => (
        <Button 
          variant="outline" 
          size="sm" 
          onClick={(e) => {
            e.stopPropagation();
            handleViewDetails(app);
          }}
        >
          View Details
        </Button>
      )
    }
  ];

  return (
    <DashboardLayout role="student">
      <PageHeader 
        title="My Applications" 
        subtitle="Track the status of your job applications." 
      />

      <div className="section-card" style={{ overflowX: 'auto' }}>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl border border-gray-100 min-h-[300px]">
            <LoadingSpinner size="large" />
            <p className="mt-4 text-gray-500 font-medium">Loading your applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            You haven't applied to any jobs yet.
          </div>
        ) : (
          <Table 
            columns={columns}
            data={applications}
            onRowClick={handleViewDetails}
          />
        )}
      </div>

      <Modal
        isOpen={!!selectedApp}
        onClose={() => setSelectedApp(null)}
        title="Application Details"
        footer={
          <div className="app-details-modal-footer">
            <Button variant="outline" onClick={() => setSelectedApp(null)}>Close</Button>
          </div>
        }
      >
        {selectedApp && (
          <div className="app-details-modal-form">
            <div className="app-details-header">
              {selectedApp.jobDetails?.logo ? (
                <img src={selectedApp.jobDetails.logo} alt={`${selectedApp.company} logo`} className="app-details-logo" />
              ) : (
                <div className="app-details-logo-placeholder">
                  <Briefcase size={32} />
                </div>
              )}
              <div className="app-details-info">
                <div className="app-details-title-row">
                  <div>
                    <h2 className="app-details-role">{selectedApp.role}</h2>
                    <p className="app-details-company">{selectedApp.company}</p>
                  </div>
                  <span className={getStatusBadge(selectedApp.status)}>{selectedApp.status}</span>
                </div>
              </div>
            </div>

            <div className="app-details-grid">
              <div className="app-details-box">
                <p className="app-details-label">Applied On</p>
                <p className="app-details-value">{selectedApp.date}</p>
              </div>
              <div className="app-details-box">
                <p className="app-details-label">Application ID</p>
                <p className="app-details-value">#{selectedApp.id.toString().padStart(6, '0')}</p>
              </div>
              {selectedApp.jobDetails && (
                <>
                  <div className="app-details-box">
                    <p className="app-details-label">Location</p>
                    <p className="app-details-value">
                      <MapPin size={14} /> {selectedApp.jobDetails.location}
                    </p>
                  </div>
                  <div className="app-details-box">
                    <p className="app-details-label">Salary</p>
                    <p className="app-details-value">
                      <DollarSign size={14} /> {selectedApp.jobDetails.salary}
                    </p>
                  </div>
                </>
              )}
            </div>

            {selectedApp.jobDetails && (
              <>
                <div className="app-details-section">
                  <h4 className="app-details-section-title">Job Description</h4>
                  <p className="app-details-text">{selectedApp.jobDetails.description}</p>
                </div>
                
                {selectedApp.jobDetails.tags && (
                  <div className="app-details-section">
                    <h4 className="app-details-section-title">Required Skills</h4>
                    <div className="app-details-skills">
                      {selectedApp.jobDetails.tags.map(tag => (
                        <span key={tag} className="skill-chip">{tag}</span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
