import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Check, X, Search } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { PageHeader, SearchInput, Table, Button } from '../../components/common';
import '../../styles/Table.css';
import './AdminVerifications.css';

export default function AdminVerifications() {
  const { users, verifyUser } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const pendingUsers = users.filter(u => u.status === 'Pending');
  
  const filteredUsers = pendingUsers.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const currentUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const columns = [
    { header: 'Name', accessor: 'name', className: 'admin-verifications-name-cell' },
    { header: 'Email', accessor: 'email' },
    { header: 'Graduation Year', accessor: 'gradYear' },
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
          <Button 
            size="sm" 
            onClick={() => verifyUser(alum.id, 'Verified')}
            icon={Check}
          >
            Verify
          </Button>
          <Button 
            size="sm" 
            variant="danger" 
            onClick={() => verifyUser(alum.id, 'Rejected')}
            icon={X}
          >
            Reject
          </Button>
        </div>
      )
    }
  ];

  return (
    <DashboardLayout role="admin">
      <PageHeader 
        title="Alumni Verifications" 
        subtitle="Verify identity of alumni registering on the portal." 
      />

      <div className="admin-verifications-section-card">
        <div className="admin-verifications-section-header">
          <SearchInput 
            placeholder="Search alumni by name or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredUsers.length === 0 ? (
          <div className="admin-verifications-empty-state">
            No pending verifications found.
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
