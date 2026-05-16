import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { bookAppointment } from '../../services/api';
import './BookAppointment.css';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

const BookAppointment = () => {
  const { id } = useParams();

  const [form, setForm] = useState({
    name: '',
    date: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBook = async () => {
    if (!form.name || !form.date) {
      alert('Please fill all fields');
      return;
    }

    const res = await bookAppointment({
      doctorId: id,
      patientName: form.name,
      date: form.date
    });

    setMessage(res.message || 'Appointment Booked Successfully');
  };

  return (
    <>
      <Navbar />
    <div className="book-container">
      <h2>Book Appointment</h2>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
      />

      <button onClick={handleBook}>Book Appointment</button>

      {message && <p>{message}</p>}
    </div>
    <Footer />
    </>
  );
};

export default BookAppointment;