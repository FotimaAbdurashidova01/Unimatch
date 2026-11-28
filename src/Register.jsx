import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from './UserContext';
import { Mail, Lock, ArrowRight, User } from 'lucide-react';
import './Register.css';

const ADMIN_EMAIL = 'admin@gmail.com';
const ADMIN_NAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

export default function Register() {
  const { setIsAuth, setUser, setIsAdmin } = useUser();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email');
    const name = formData.get('name');
    const password = formData.get('password');

    setTimeout(() => {
      if (
        email.trim().toLowerCase() === ADMIN_EMAIL &&
        name.trim().toLowerCase() === ADMIN_NAME &&
        password === ADMIN_PASSWORD
      ) {
        setIsAuth(true);
        setIsAdmin(true);
        setUser({ name, email, role: 'admin' });
        navigate('/admin');
      } else {
        setIsAuth(true);
        setIsAdmin(false);
        setUser({ name, email });
        navigate('/quiz');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="auth-page">
      <div className="auth-card-container">
        <div className="auth-header">
          <h2>Create your account</h2>
          <p>Join thousands of students finding their dream university.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-wrapper">
            <label>Email Address</label>
            <div className="input-icon-group">
              <Mail size={18} className="input-icon" />
              <input type="email" name="email" placeholder="name@example.com" required />
            </div>
          </div>

          <div className="input-wrapper">
            <label>Full Name</label>
            <div className="input-icon-group">
              <User size={18} className="input-icon" />
              <input type="text" name="name" placeholder="Name" required />
            </div>
          </div>

          <div className="input-wrapper">
            <label>Password</label>
            <div className="input-icon-group">
              <Lock size={18} className="input-icon" />
              <input type="password" name="password" placeholder="Create a password" required />
            </div>
          </div>

          <button type="submit" className="btn-auth-submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Continue'}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}