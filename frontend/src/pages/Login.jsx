import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, Eye, EyeOff } from 'lucide-react';
import { Button, Input, Card } from '../components/common';
import './Login.css';

export default function Login() {

  const [role, setRole] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // ✅ simple validation
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {

      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {

        // ✅ store token and user
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        // ✅ role-based redirect (clean version)
        if (data.user.role === "student") {
          navigate('/student/dashboard');
        } else if (data.user.role === "alumni") {
          navigate('/alumni/dashboard');
        } else if (data.user.role === "admin") {
          navigate('/admin/dashboard');
        }

      } else {
        alert(data.message || "Invalid credentials");
      }

    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  return (
    <div className="login-container">

      <header className="login-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">
              <img
                src="https://res.cloudinary.com/dwxqqx0oe/image/upload/v1772097342/VVITU-logo_ejvk7p.jpg"
                className='website-logo'
                alt="VVITU-logo"
              />
            </div>
            <span className="brand-name">VVIT University</span>
          </div>
        </div>
      </header>

      <main className="login-main">
        <Card
          className="login-card"
          title="Welcome Back"
          subtitle="Access your personalized dashboard"
        >

          {/* Role Selector UI (visual only) */}
          <div className="role-selector">
            <div className="role-group">
              {['student', 'alumni', 'admin'].map((r) => (
                <div
                  key={r}
                  className={`role-option ${role === r ? 'active' : ''}`}
                  onClick={() => setRole(r)}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </div>
              ))}
            </div>
          </div>

          <form className="login-form" onSubmit={handleLogin}>

            <Input
              label="Email"
              icon={Mail}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              icon={Lock}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="password-input"
              rightIcon={showPassword ? EyeOff : Eye}
              onRightIconClick={() => setShowPassword(!showPassword)}
            />

            <div className="checkbox-group">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember" className="checkbox-label">
                Remember me for 30 days
              </label>
            </div>

            <Button type="submit" fullWidth icon={LogIn} size="lg">
              Sign In
            </Button>

          </form>

          <div className="card-footer-text">
            {role === 'alumni' ? (
              <p className="footer-text">
                Don't have an account?
                <span
                  className="register-link"
                  onClick={() => navigate('/register')}
                >
                  Register Now
                </span>
              </p>
            ) : (
              <p className="footer-text">
                Need an account? Contact your administrator.
              </p>
            )}
          </div>

        </Card>
      </main>

      <footer className="page-footer">
        <div className="footer-links">
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Service</a>
          <a href="#" className="footer-link">Help Center</a>
        </div>
        <p className="copyright">
          © 2024 University Placement Portal. All rights reserved.
        </p>
      </footer>

    </div>
  );
}
