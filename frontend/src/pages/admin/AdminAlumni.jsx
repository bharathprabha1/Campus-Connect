import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Search, Shield, Ban, CheckCircle, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { PageHeader, SearchInput, Table, Button, LoadingSpinner } from '../../components/common';
import '../../styles/Table.css';
import './AdminAlumni.css';

export default function AdminAlumni() {
  const { users, verifyUser, isLoading } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter only alumni
  const alumniUsers = users.filter(u => u.role.toLowerCase() === 'alumni');
  
  const filteredUsers = alumniUsers.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || u.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const currentUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const columns = [
    {
      header: 'Name & Details',
      render: (alum) => (
        <div className="alumni-profile-cell">
          <div className="alumni-avatar-sm" style={{ backgroundImage: `url(https://i.pravatar.cc/150?u=${alum.id})` }}></div>
          <div>
            <div className="alumni-name">{alum.name}</div>
            <div className="alumni-role">
              {alum.jobTitle ? `${alum.jobTitle} at ${alum.company}` : 'Role not specified'}
            </div>
            <div className="alumni-grad-year">Class of {alum.gradYear}</div>
          </div>
        </div>
      )
    },
    { header: 'Email', accessor: 'email' },
    { header: 'Department', accessor: 'dept' },
    {
      header: 'Status',
      render: (alum) => (
        <span className={`status-badge ${alum.status.toLowerCase()}`}>{alum.status}</span>
      )
    },
    {
      header: 'Actions',
      render: (alum) => (
        <div className="action-btn-group">
          {alum.status !== 'Verified' && (
            <Button 
              size="sm"
              title="Verify"
              onClick={() => verifyUser(alum.id, 'Verified')}
            >
              Verify
            </Button>
          )}
          {alum.status !== 'Rejected' && (
            <Button 
              size="sm"
              variant="danger"
              title="Reject/Ban"
              onClick={() => verifyUser(alum.id, 'Rejected')}
            >
              Reject
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <DashboardLayout role="admin">
      <PageHeader 
        title="Alumni Directory" 
        subtitle="Manage all registered alumni and their verification status." 
      />

      <div className="alumni-section-card">
        <div className="alumni-section-header">
          <SearchInput 
            placeholder="Search alumni..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className="filter-group">
            <select 
              className="filter-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12">
            <LoadingSpinner size="large" />
            <p className="mt-4 text-gray-500 font-medium">Loading alumni directory...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="alumni-empty-state">
            No alumni found matching your criteria.
          </div>
        ) : (
          <Table 
            columns={columns}
            data={currentUsers}
            pagination={{
              currentPage,
              totalPages,
              onPageChange: setCurrentPage
            }}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
