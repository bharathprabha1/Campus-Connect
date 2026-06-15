import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import StudentJobs from './pages/student/StudentJobs';
import StudentApplications from './pages/student/StudentApplications';
import StudentSettings from './pages/student/StudentSettings';
import AlumniDashboard from './pages/alumni/AlumniDashboard';
import AlumniPostJob from './pages/alumni/AlumniPostJob';
import AlumniMyJobs from './pages/alumni/AlumniMyJobs';
import AlumniProfile from './pages/alumni/AlumniProfile';
import AlumniSettings from './pages/alumni/AlumniSettings';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminVerifications from './pages/admin/AdminVerifications';
import AdminJobs from './pages/admin/AdminJobs';
import AdminShortlisted from './pages/admin/AdminShortlisted';
import AdminAlumni from './pages/admin/AdminAlumni';
import AdminProfile from './pages/admin/AdminProfile';
import AdminEvents from './pages/admin/AdminEvents';
import AdminSettings from './pages/admin/AdminSettings';

export default function App() {
  return (
    <DataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Student Routes */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/profile" element={<StudentProfile />} />
          <Route path="/student/jobs" element={<StudentJobs />} />
          <Route path="/student/applications" element={<StudentApplications />} />
          <Route path="/student/settings" element={<StudentSettings />} />
          
          {/* Alumni Routes */}
          <Route path="/alumni/dashboard" element={<AlumniDashboard />} />
          <Route path="/alumni/post-job" element={<AlumniPostJob />} />
          <Route path="/alumni/my-jobs" element={<AlumniMyJobs />} />
          <Route path="/alumni/profile" element={<AlumniProfile />} />
          <Route path="/alumni/settings" element={<AlumniSettings />} />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/verifications" element={<AdminVerifications />} />
          <Route path="/admin/jobs" element={<AdminJobs />} />
          <Route path="/admin/shortlisted" element={<AdminShortlisted />} />
          <Route path="/admin/alumni" element={<AdminAlumni />} />
          <Route path="/admin/profile" element={<AdminProfile />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Routes>
      </Router>
    </DataProvider>
  );
}
