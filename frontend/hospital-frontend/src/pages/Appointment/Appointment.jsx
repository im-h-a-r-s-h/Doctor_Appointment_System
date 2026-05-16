import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { bookAppointment, getDoctors } from '../../services/api';
import './Appointment.css';

const Appointment = () => {
  const [form, setForm] = useState({
    name: '',
    doctorId: '',
    date: '',
  });

  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState('');
  const [searchParams] = useSearchParams(); // ✅ NEW

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const data = await getDoctors();
        setDoctors(Array.isArray(data) ? data : []);

        // ✅ GET doctorId from URL
        const doctorIdFromURL = searchParams.get('doctorId');

        if (doctorIdFromURL) {
          setForm((prev) => ({
            ...prev,
            doctorId: String(doctorIdFromURL), // ✅ ensure string match
          }));
        }
      } catch (err) {
        console.error(err);
        setDoctors([]);
      }
    }

    fetchDoctors();
  }, [searchParams]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await bookAppointment(form);
      setMessage(res?.message || 'Appointment booked!');
    } catch (err) {
      console.error(err);
      setMessage('Error booking appointment');
    }
  };

  return (
    <div>
      <Navbar />

      <h2>Book Appointment</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <select
          name="doctorId"
          value={form.doctorId}
          onChange={handleChange}
          required
        >
          <option value="">Select Doctor</option>

          {doctors.map((doc) => (
            <option key={doc.id} value={String(doc.id)}> {/* ✅ FIX */}
              {doc.name} - {doc.specialization}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <button type="submit">Book</button>
      </form>

      {message && <p>{message}</p>}

      <Footer />
    </div>
  );
};

export default Appointment;