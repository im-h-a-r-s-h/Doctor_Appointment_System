import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { getDoctors } from '../../services/api';
import './Home.css';

const Home = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchDoctors() {
      try {
        setLoading(true);
        setError('');
        const data = await getDoctors();
        setDoctors(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to fetch doctors:', err);
        setError('Failed to load doctors. Backend may not be running.');
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    }
    fetchDoctors();
  }, []);

  if (loading) {
    return (
      <div>
        <Navbar />
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Loading doctors...</h2>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <h2>Available Doctors</h2>
      {error && (
        <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>
      )}
      <ul className="doctor-list">
        {doctors.length > 0 ? (
          doctors.map((doc) => (
            <li 
              key={doc.id} 
              onClick={() => navigate(`/appointment?doctorId=${doc.id}`)}
              style={{ cursor: 'pointer' }}
            >
              {doc.name} - {doc.specialization}
            </li>
          ))
        ) : (
          <p>No doctors available. Start the backend server to see data.</p>
        )}
      </ul>
      <Footer />
    </div>
  );
};

export default Home;