import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { getAppointments } from '../../services/api';
import './MyAppointments.css';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    async function fetchAppointments() {
      try {
        const data = await getAppointments();
        setAppointments(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setAppointments([]);
      }
    }
    fetchAppointments();
  }, []);

  return (
    <div>
      <Navbar />

      <h2>My Appointments</h2>

      <ul className="appointment-list">
        {appointments.length > 0 ? (
          appointments.map((appt) => (
            <li key={appt.id}>
              <strong>{appt.name}</strong> booked with Doctor ID: {appt.doctorId} on {appt.date}
            </li>
          ))
        ) : (
          <p>No appointments found</p>
        )}
      </ul>

      <Footer />
    </div>
  );
};

export default MyAppointments;