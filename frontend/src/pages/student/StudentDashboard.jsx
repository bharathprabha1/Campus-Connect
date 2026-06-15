import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useData } from '../../context/DataContext';
import { PageHeader, LoadingSpinner } from '../../components/common';
import StudentProfileCard from '../../features/student/components/StudentProfileCard';
import TechnicalSkills from '../../features/student/components/TechnicalSkills';
import StudentProjects from '../../features/student/components/StudentProjects';
import RecentJobs from '../../features/student/components/RecentJobs';
import './StudentDashboard.css';

export default function StudentDashboard() {
  const { jobs, isLoading } = useData();

  const studentUser = {
    name: 'Alex Morgan',
    rollNo: 'CS21B1042',
    semester: '7th',
    year: '2024-25',
    cgpa: '8.5',
    backlogs: '0',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDffzVtYrnJdIUadTkz8W9gUnz1drz9o1Q9Dr9jCVkRgbRp8vCiM7xFjsIyLlNOo0Tho8C01SaYSa2otpPauvXfzzZjAf9zDHXxGkXhG1L1NR3UvhDx1VNliJUZY_J4csr2K3Y89UkcgTsZOYkrAeQNrd13gMJxkOoVMQRrx7Zg-lV_uV-9iT13KIOrP5j4XUPAaVjuXD4AKafrSmaslPaayTqB1yMSbYKhvnVNh_YEhGbk7spYCuvxWTzvUNjCX_MooLdTLiEGldE'
  };

  const skills = ['JavaScript', 'React.js', 'Node.js', 'Python', 'PostgreSQL', 'Git'];

  const projects = [
    {
      title: 'E-Commerce API',
      description: 'RESTful API built with Node.js and Express for a multi-vendor marketplace featuring auth & payments.',
      tech: [{ name: 'Node.js', color: 'blue' }, { name: 'MongoDB', color: 'green' }]
    },
    {
      title: 'AI Chatbot',
      description: 'Customer support bot using Python and NLP libraries integrated with Slack workspace.',
      tech: [{ name: 'Python', color: 'yellow' }, { name: 'NLP', color: 'purple' }]
    }
  ];

  const recentJobs = jobs.slice(0, 3);

  return (
    <DashboardLayout role="student">
      <PageHeader 
        title="Student Dashboard" 
        subtitle="Overview of your academic progress and placement activities." 
      />

      {isLoading ? (
        <div className="flex flex-col items-center justify-center p-24 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <LoadingSpinner size="large" />
          <p className="mt-4 text-gray-500 font-medium">Preparing your dashboard...</p>
        </div>
      ) : (
        <div className="dashboard-grid">
          <div className="main-column">
            <StudentProfileCard user={studentUser} />
            <TechnicalSkills skills={skills} />
            <StudentProjects projects={projects} />
          </div>

          <div className="side-column">
            <RecentJobs jobs={recentJobs} />
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
