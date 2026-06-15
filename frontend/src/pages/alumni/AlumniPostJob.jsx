import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PageHeader, Input, Button } from '../../components/common';
import './AlumniPostJob.css';

import { Briefcase, DollarSign } from 'lucide-react';

export default function AlumniPostJob() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    level: 'Entry Level',
    salary: '',
    description: '',
    tags: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ✅ UPDATED FUNCTION (Backend connected)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.split(',').map(t => t.trim())
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Job posted successfully");
        navigate('/alumni/my-jobs');
      } else {
        alert(data.message || "Failed to post job");
      }

    } catch (error) {
      console.error(error);
      alert("Error posting job");
    }
  };

  return (
    <DashboardLayout role="alumni">
      <PageHeader 
        title="Post a New Job" 
        subtitle="Share opportunities with students from your alma mater." 
      />

      <div className="form-card">
        <form className="job-form" onSubmit={handleSubmit}>
          
          <div className="form-section">
            <h3 className="form-section-title">
              <Briefcase size={20} className="text-primary" />
              Job Details
            </h3>
            
            <div className="form-row">
              <div className="form-group flex-1">
                <Input 
                  label="Job Title"
                  name="title"
                  placeholder="e.g. Software Engineer" 
                  value={formData.title}
                  required
                  onChange={handleChange}
                />
              </div>
              <div className="form-group flex-1">
                <Input 
                  label="Company Name"
                  name="company"
                  placeholder="e.g. Google" 
                  value={formData.company}
                  required
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group flex-1">
                <Input 
                  label="Location"
                  name="location"
                  placeholder="e.g. Remote, Hyderabad" 
                  value={formData.location}
                  required
                  onChange={handleChange}
                />
              </div>
              <div className="form-group flex-1">
                <label className="form-label">Employment Type</label>
                <select name="type" className="form-input" value={formData.type} onChange={handleChange}>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Job Description</label>
              <textarea 
                name="description"
                className="form-input" 
                rows={6} 
                placeholder="Describe responsibilities and requirements..."
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">
              <DollarSign size={20} className="text-primary" />
              Requirements & Compensation
            </h3>
            
            <div className="form-row">
              <div className="form-group flex-1">
                <label className="form-label">Experience Level</label>
                <select name="level" className="form-input" value={formData.level} onChange={handleChange}>
                  <option value="Entry Level">Entry Level</option>
                  <option value="Mid Level">Mid Level</option>
                  <option value="Senior Level">Senior Level</option>
                </select>
              </div>
              <div className="form-group flex-1">
                <Input 
                  label="Salary Range (Optional)"
                  name="salary"
                  placeholder="e.g. 6LPA - 12LPA" 
                  value={formData.salary}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <Input 
                label="Required Skills (Tags)"
                name="tags"
                placeholder="React, Node.js, Python" 
                value={formData.tags}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions">
            <Button variant="outline" onClick={() => navigate('/alumni/dashboard')}>
              Cancel
            </Button>
            <Button type="submit">Post Job</Button>
          </div>

        </form>
      </div>
    </DashboardLayout>
  );
}