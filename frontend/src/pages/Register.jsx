import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, User, Briefcase, Building, ArrowRight, Eye, EyeOff, Phone, Linkedin, FileText, CreditCard } from 'lucide-react';
import { Button, Input, Card } from '../components/common';
import './Register.css';

export default function Register() {
  const [role] = useState('alumni');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // State for form fields
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    rollNumber: '',
    department: '',
    gradYear: '',
    mobile: '',
    company: '',
    jobTitle: '',
    linkedin: '',
    degreeCert: null,
    collegeId: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    // In a real app, this would call an API with formData
    console.log('Registering with:', formData);
    alert(`Registered successfully as ${role}! Please login.`);
    navigate('/login');
  };

  const departments = [
    'Computer Science',
    'Information Technology',
    'Electronics & Communication',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Chemical Engineering',
    'Biotechnology'
  ];

  const gradYears = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i);

  return (
    <div className="login-container">
      <header className="login-header">
        <div className="header-content">
          <div className="logo-section register-logo-section" onClick={() => navigate('/')}>
            <div className="logo-icon">
              <img src="https://res.cloudinary.com/dwxqqx0oe/image/upload/v1772097342/VVITU-logo_ejvk7p.jpg" className='website-logo' alt="VVITU-logo" />
            </div>
            <span className="brand-name">Placement Portal</span>
          </div>
          <nav className="nav-links">
            <Button variant="ghost" onClick={() => navigate('/login')}>Login</Button>
          </nav>
        </div>
      </header>

      <main className="login-main">
        <Card 
          className="login-card"
          title="Create Account"
          subtitle="Join the community as an Alumni"
        >
          <form className="login-form" onSubmit={handleRegister}>
            {/* Personal Information */}
            <h3 className="form-section-title">Personal Information</h3>
            
            <Input 
              label="Full Name"
              name="fullName"
              icon={User}
              placeholder="John Doe"
              required
              value={formData.fullName}
              onChange={handleChange}
            />

            <Input 
              label="Personal Email"
              name="email"
              type="email"
              icon={Mail}
              placeholder="john.doe@example.com"
              required
              value={formData.email}
              onChange={handleChange}
            />

            <Input 
              label="Roll Number"
              name="rollNumber"
              icon={CreditCard}
              placeholder="R12345678"
              required
              value={formData.rollNumber}
              onChange={handleChange}
            />

            <div className="form-group">
              <label className="form-label">Department</label>
              <div className="input-wrapper">
                <Briefcase size={18} className="input-icon" />
                <select 
                  name="department"
                  className="custom-input input-with-icon"
                  required
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Graduation Year</label>
              <div className="input-wrapper">
                <GraduationCap size={18} className="input-icon" />
                <select 
                  name="gradYear"
                  className="custom-input input-with-icon"
                  required
                  value={formData.gradYear}
                  onChange={handleChange}
                >
                  <option value="">Select Year</option>
                  {gradYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
            </div>

            <Input 
              label="Mobile Number"
              name="mobile"
              type="tel"
              icon={Phone}
              placeholder="+1 234 567 8900"
              required
              value={formData.mobile}
              onChange={handleChange}
            />

            <h3 className="form-section-title">Professional Information</h3>

            <Input 
              label="Current Company Name"
              name="company"
              icon={Building}
              placeholder="Tech Corp Inc."
              required
              value={formData.company}
              onChange={handleChange}
            />

            <Input 
              label="Current Job Title"
              name="jobTitle"
              icon={Briefcase}
              placeholder="Senior Software Engineer"
              required
              value={formData.jobTitle}
              onChange={handleChange}
            />

            <Input 
              label="LinkedIn Profile URL"
              name="linkedin"
              type="url"
              icon={Linkedin}
              placeholder="https://linkedin.com/in/johndoe"
              value={formData.linkedin}
              onChange={handleChange}
            />

            <h3 className="form-section-title">Verification Section</h3>

            <div className="form-group">
              <label className="form-label">Upload Degree Certificate (Optional)</label>
              <div className="file-upload-wrapper">
                <input 
                  type="file" 
                  name="degreeCert"
                  id="degreeCert"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="file-input"
                  onChange={handleChange}
                />
                <label htmlFor="degreeCert" className="file-label">
                  <FileText size={18} />
                  <span>{formData.degreeCert ? formData.degreeCert.name : "Choose PDF/JPG/PNG"}</span>
                  <div className="upload-btn">Browse</div>
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Upload College ID (Optional)</label>
              <div className="file-upload-wrapper">
                <input 
                  type="file" 
                  name="collegeId"
                  id="collegeId"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="file-input"
                  onChange={handleChange}
                />
                <label htmlFor="collegeId" className="file-label">
                  <CreditCard size={18} />
                  <span>{formData.collegeId ? formData.collegeId.name : "Choose File"}</span>
                  <div className="upload-btn">Browse</div>
                </label>
              </div>
            </div>

            <Input 
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              icon={Lock}
              placeholder="Create a strong password"
              required
              className="password-input"
              rightIcon={showPassword ? EyeOff : Eye}
              onRightIconClick={() => setShowPassword(!showPassword)}
              value={formData.password}
              onChange={handleChange}
            />

            <Button type="submit" fullWidth icon={ArrowRight} size="lg">
              Create Account
            </Button>
          </form>

          <div className="card-footer-text">
            <p className="footer-text">
              Already have an account? 
              <span 
                className="register-link" 
                onClick={() => navigate('/login')}
              >
                Sign In
              </span>
            </p>
          </div>
        </Card>
      </main>

      <footer className="page-footer">
        <div className="footer-links">
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Service</a>
          <a href="#" className="footer-link">Help Center</a>
        </div>
        <p className="copyright">© 2024 University Placement Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}
