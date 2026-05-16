import React, { useState } from 'react';
import { useAuth } from '../../utils/AuthContext';
import { login as apiLogin } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = await apiLogin(form);
      login(token);

      // Navigate based on role (from decoded user in AuthContext)
      setTimeout(() => {
        const userRole = JSON.parse(localStorage.getItem('user') || '{}').role;
        if (userRole === 'ADMIN') navigate('/admin');
        else if (userRole === 'DOCTOR') navigate('/doctor');
        else if (userRole === 'PATIENT') navigate('/patient');
        else navigate('/');
      }, 100);
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="login-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Login;

