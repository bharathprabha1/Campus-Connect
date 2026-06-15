import React from 'react';
import { BadgeCheck } from 'lucide-react';
import { Card, Avatar } from '../../../components/common';
import './StudentProfileCard.css';

export default function StudentProfileCard({ user }) {
  return (
    <Card className="profile-card">
      <Avatar 
        size="xl" 
        src={user.img} 
        alt={user.name}
      />
      <div className="profile-info">
        <h2 className="profile-name">
          {user.name}
          <BadgeCheck className="verified-badge" size={20} fill="#F0806C" color="white" />
        </h2>
        <p className="profile-meta">Roll No: {user.rollNo}</p>

        <div className="stats-grid">
          <div className="stat-box">
            <p className="stat-label">Semester</p>
            <p className="stat-value">{user.semester}</p>
          </div>
          <div className="stat-box">
            <p className="stat-label">Year</p>
            <p className="stat-value">{user.year}</p>
          </div>
          <div className="stat-box highlight-primary">
            <p className="stat-label">CGPA</p>
            <p className="stat-value primary">{user.cgpa}</p>
          </div>
          <div className="stat-box highlight-success">
            <p className="stat-label">Backlogs</p>
            <p className="stat-value success">{user.backlogs}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
