import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useData } from '../../context/DataContext';
import { Button, PageHeader, LoadingSpinner } from '../../components/common';
import AlumniStats from '../../features/alumni/components/AlumniStats';
import ActiveJobListings from '../../features/alumni/components/ActiveJobListings';
import ShortlistedStudents from '../../features/alumni/components/ShortlistedStudents';
import './AlumniDashboard.css';

export default function AlumniDashboard() {
  const navigate = useNavigate();
  const { jobs, applications, users, isLoading } = useData();

  // Filter jobs posted by 'alumni1'
  const myJobs = jobs.filter(job => job.postedBy === 'alumni1');
  const activeJobs = myJobs.filter(job => job.status === 'Approved');
  
  // Calculate total applicants for all jobs posted by this alumni
  const myApplications = applications.filter(app => 
    myJobs.some(job => job.id === app.jobId)
  );
  
  const totalApplicants = myApplications.length;

  // Filter for shortlisted students for this alumni's jobs
  const shortlistedApps = myApplications.filter(app => 
    ['Shortlisted', 'Interviewing', 'Offered'].includes(app.status)
  );

  return (
    <DashboardLayout role="alumni">
      <PageHeader 
        title="Alumni Dashboard" 
        subtitle="Manage your job postings and connect with students."
        actions={
          <Button 
            icon={Plus}
            onClick={() => navigate('/alumni/post-job')}
            className="post-job-btn"
          >
            Post New Job
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex flex-col items-center justify-center p-24 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <LoadingSpinner size="large" />
          <p className="mt-4 text-gray-500 font-medium">Loading your dashboard...</p>
        </div>
      ) : (
        <>
          <AlumniStats 
            totalPosted={myJobs.length}
            activeCount={activeJobs.length}
            applicantsCount={totalApplicants}
            shortlistedCount={shortlistedApps.length}
          />

          <div className="alumni-dashboard-grid">
            <div className="alumni-main-column">
              <ActiveJobListings jobs={activeJobs} applications={applications} />
            </div>

            <div className="alumni-side-column">
              <ShortlistedStudents applicants={shortlistedApps} users={users} />
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
