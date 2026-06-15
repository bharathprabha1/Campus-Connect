import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  FileText, 
  User, 
  Settings, 
  Users,
  Calendar,
  CheckSquare
} from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';
import './DashboardLayout.css';

export default function DashboardLayout({ children, role = 'student' }) {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    navigate('/login');
  };

  const getNavItems = () => {
    switch(role) {
      case 'student':
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/student/dashboard' },
          { icon: Briefcase, label: 'Job Listings', path: '/student/jobs' },
          { icon: FileText, label: 'Applications', path: '/student/applications' },
          { icon: User, label: 'Profile', path: '/student/profile' },
          { icon: Settings, label: 'Settings', path: '/student/settings' },
        ];
      case 'alumni':
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/alumni/dashboard' },
          { icon: Briefcase, label: 'Post Job', path: '/alumni/post-job' },
          { icon: FileText, label: 'My Jobs', path: '/alumni/my-jobs' },
          { icon: User, label: 'Profile', path: '/alumni/profile' },
          { icon: Settings, label: 'Settings', path: '/alumni/settings' },
        ];
      case 'admin':
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
          { icon: Users, label: 'Alumni', path: '/admin/alumni' },
          { icon: Briefcase, label: 'Jobs', path: '/admin/jobs' },
          { icon: CheckSquare, label: 'Shortlisted', path: '/admin/shortlisted' },
          { icon: User, label: 'Profile', path: '/admin/profile' },
          { icon: Settings, label: 'Settings', path: '/admin/settings' },
        ];
      default:
        return [];
    }
  };

  const getUserInfo = () => {
    switch(role) {
      case 'student':
        return { name: 'Alex Morgan', role: 'Final Year, CS Dept', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBw7bzLj3SpMQhAa-NpZx0b6ao9VoY3LGnOmpRlSchsIDKB4mWatCd2uDcfirYYuxCx6Jm9_t3kC8cEC_ERKNp2p2zqTpsHUcsV0Q1phEGidx3e8sGRj02p2TB4wIvmolmjHzmmxU_nW7Y2LvtZL9kO5ihnbl6QKHa8VJ5yDhhTbHF5WRF7tn-7jTURHnjwj2Pqm56KHeoOEW2z4f_UgybUMntE_-Z1A2aspwkSuux41Q-zvS7vWYltTEssjCymUwQcEE4RvYlo9sk' };
      case 'alumni':
        return { name: 'Alex Johnson', role: 'Senior Product Designer', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ9DLi4BgXceGmSKjSA_39HBkXE62LglH-2wee_P1xtdANabeZ1QTaHptOfmQjlk8h6S_sclHLTMnBQ5mxk5gTvLsLTxjfjPE85s3ffoTGOeCA3epPNT43-igGzHAV9ht4HjOCO4AkKCNwEZ79LWSz01m5QRPgyPuUKfhK5Y8u1LTKPIMY3QQB0zvVcEYKS4t1uc9HJC03hFdW2NjJGMhPCPQ0FYr6h1B1bfQ2ie-Hupx1RTQnTUhCRKQp8NP5uaxtrgX9arnYy2s' };
      case 'admin':
        return { name: 'Admin User', role: 'Management Console', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2Ta-Fe28chFrJtGutD1XvwCCh-48zr7p5aBttcFt6IrLw-cwoXwmDE9jtO__lUJC-Sh_WVlAeGjcl38U78pxa93g0BJxAskK2tCxNCBJSICCWhUoanIctMS_rCchF8p5fHTqkJvTPxXRbnWoTphr9W6WlfxC-Vpwd2fGcch00nvwGkmYbodYLwF-9ibmU6JTDPYjGreBEaTG7cbUd_Q2IBzECZ1juYTAQ9dx3LrkeCtJs5hJi-_uSiKSIANt6H0Lghg1Q-S2t7ms' };
      default:
        return { name: 'User', role: 'Guest', img: '' };
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        navItems={getNavItems()} 
        user={getUserInfo()} 
        onLogout={handleLogout}
      />
      <div className="main-content">
        <Header role={role} onToggleSidebar={() => setIsSidebarOpen(true)} />
        <main className="page-content">
          <div className="content-container">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
