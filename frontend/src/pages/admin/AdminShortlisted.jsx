import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Mail, Search, Star, X, Briefcase, Calendar, GraduationCap, Building, CheckCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { PageHeader, SearchInput, Table, Modal, Button, LoadingSpinner } from '../../components/common';
import '../../styles/Table.css';
import './AdminShortlisted.css';

export default function AdminShortlisted() {
  const { applications, updateApplicationStatus, users, isLoading } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  // Filter for applications that are beyond 'Applied' status
  const shortlisted = applications.filter(app => 
    app.status !== 'Applied' && app.status !== 'Rejected'
  );

  const filteredShortlisted = shortlisted.filter(item => 
    item.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredShortlisted.length / itemsPerPage);
  const currentShortlisted = filteredShortlisted.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
  };

  const columns = [
    { header: 'Application ID', render: (item) => <span className="shortlisted-app-id">#{item.id}</span> },
    {
      header: 'Student Name',
      render: (item) => {
        const student = users.find(u => u.id === item.userId);
        return (
          <div 
            className="shortlisted-profile-cell"
            onClick={() => student && handleViewStudent(student)}
          >
            <div className="shortlisted-avatar-sm" style={{ backgroundImage: `url(https://i.pravatar.cc/150?u=${item.userId})` }}></div>
            <div>
              <div className="shortlisted-name">{student ? student.name : `ID: ${item.userId}`}</div>
              {student && (
                <div className="shortlisted-meta">
                  {student.dept} • Class of {student.gradYear}
                </div>
              )}
            </div>
          </div>
        );
      }
    },
    { header: 'Role', accessor: 'role' },
    { header: 'Company', accessor: 'company' },
    {
      header: 'Current Status',
      render: (item) => (
        <select 
          className="shortlisted-status-select" 
          value={item.status}
          onChange={(e) => updateApplicationStatus(item.id, e.target.value)}
        >
          <option value="Reviewing">Reviewing</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interviewing">Interviewing</option>
          <option value="Offered">Offered</option>
        </select>
      )
    },
    {
      header: 'Actions',
      render: (item) => (
        <div className="action-btn-group">
          <Button variant="outline" size="sm" icon={Mail}>
            Email
          </Button>
        </div>
      )
    }
  ];

  return (
    <DashboardLayout role="admin">
      <PageHeader 
        title="Shortlisted Candidates" 
        subtitle="Track students who have been shortlisted by companies." 
      />

      <div className="shortlisted-section-card">
        <div className="shortlisted-section-header">
          <SearchInput 
            placeholder="Search roles or companies..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12">
            <LoadingSpinner size="large" />
            <p className="mt-4 text-gray-500 font-medium">Loading shortlisted candidates...</p>
          </div>
        ) : (
          <Table 
            columns={columns}
            data={currentShortlisted}
            pagination={{
              currentPage,
              totalPages,
              onPageChange: setCurrentPage
            }}
          />
        )}
      </div>

      <Modal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        title="Student Details"
        footer={
          <div className="shortlisted-modal-actions">
            <Button icon={Mail}>
              Send Email
            </Button>
            <Button variant="outline">
              View Full Profile
            </Button>
          </div>
        }
      >
        {selectedStudent && (
          <div className="shortlisted-modal-content">
            <div className="shortlisted-profile-header">
              <div className="shortlisted-avatar-xl" style={{ backgroundImage: `url(https://i.pravatar.cc/150?u=${selectedStudent.id})` }}></div>
              <div className="shortlisted-header-info">
                <h2 className="shortlisted-profile-name">{selectedStudent.name}</h2>
                <div className="shortlisted-profile-email">
                  <Mail size={14} />
                  {selectedStudent.email}
                </div>
                <span className={`status-badge ${selectedStudent.status.toLowerCase()} shortlisted-status-pill`}>
                  {selectedStudent.status}
                </span>
              </div>
            </div>
            
            <div className="shortlisted-details-grid">
              <div className="shortlisted-detail-box">
                <div className="shortlisted-detail-icon">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <p className="shortlisted-detail-label">Department</p>
                  <p className="shortlisted-detail-value">{selectedStudent.dept}</p>
                </div>
              </div>
              
              <div className="shortlisted-detail-box">
                <div className="shortlisted-detail-icon">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="shortlisted-detail-label">Graduation Year</p>
                  <p className="shortlisted-detail-value">{selectedStudent.gradYear}</p>
                </div>
              </div>

              <div className="shortlisted-detail-box">
                <div className="shortlisted-detail-icon">
                  <Briefcase size={18} />
                </div>
                <div>
                  <p className="shortlisted-detail-label">Role</p>
                  <p className="shortlisted-detail-value">{selectedStudent.role || 'Student'}</p>
                </div>
              </div>

              <div className="shortlisted-detail-box">
                <div className="shortlisted-detail-icon">
                  <CheckCircle size={18} />
                </div>
                <div>
                  <p className="shortlisted-detail-label">Verification</p>
                  <p className="shortlisted-detail-value">{selectedStudent.status}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
