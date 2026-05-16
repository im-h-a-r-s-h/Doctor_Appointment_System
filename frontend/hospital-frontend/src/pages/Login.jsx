import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import { useAuth } from '../utils/AuthContext';
import { login as apiLogin } from '../services/api';
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = await apiLogin(form);

      if (!token || token === 'Invalid Credentials') {
        alert('Invalid username or password');
        return;
      }

      login(token);

      const user = JSON.parse(localStorage.getItem('user') || '{}');

      // ✅ Role validation
      if (role && user.role !== role) {
        alert(`You selected ${role}, but logged in as ${user.role}`);
        return;
      }

      // ✅ Navigation
      if (user.role === 'ADMIN') navigate('/admin');
      else if (user.role === 'DOCTOR') navigate('/doctor');
      else if (user.role === 'PATIENT') navigate('/patient');
      else navigate('/');

    } catch (error) {
      console.error(error);
      alert('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="login">

        <h2>Login as:</h2>

        <div className="role-select">
          <button onClick={() => setRole('ADMIN')} className={role==='ADMIN'?'active':''}>Admin</button>
          <button onClick={() => setRole('DOCTOR')} className={role==='DOCTOR'?'active':''}>Doctor</button>
          <button onClick={() => setRole('PATIENT')} className={role==='PATIENT'?'active':''}>Patient</button>
        </div>

        {role && (
          <>
            <h3>{role} Login</h3>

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
          </>
        )}

      </div>

      <Footer />
    </>
  );
};

export default Login;