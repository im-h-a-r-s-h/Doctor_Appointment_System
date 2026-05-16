import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { getDoctorAppointments, getToken, API } from '../../services/api';
import './Doctor.css';

const Doctor = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getDoctorAppointments();
      setAppointments(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load doctor appointments:', error);
      setError(error.message || 'Failed to load doctor appointments');
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await fetch(`${API}/doctor/update/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + getToken()
        },
        body: JSON.stringify({ status })
      });

      load();
    } catch (error) {
      console.error('Failed to update appointment status:', error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="doctor">
        <h2>Doctor Dashboard</h2>

        {loading ? (
          <p>Loading appointments...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="4">No appointments found.</td>
                </tr>
              ) : (
                appointments.map(a => (
                  <tr key={a.id}>
                    <td>{a.patientName}</td>
                    <td>{a.date}</td>
                    <td>{a.status}</td>

                    <td className="actions">
                      <button onClick={() => updateStatus(a.id, 'CONFIRMED')}>
                        Confirm
                      </button>

                      <button onClick={() => updateStatus(a.id, 'COMPLETED')}>
                        Complete
                      </button>

                      <button onClick={() => updateStatus(a.id, 'CANCELLED')}>
                        Cancel
                      </button>

                      <button onClick={() => updateStatus(a.id, 'NO_SHOW')}>
                        No Show
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Doctor;