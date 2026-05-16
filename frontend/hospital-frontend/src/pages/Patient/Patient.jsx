import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { getDoctors } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import './Patient.css';

const Patient = () => {
  const [doctors, setDoctors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [mode, setMode] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [sort, setSort] = useState(''); // ✅ moved inside component

  const navigate = useNavigate();

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    const data = await getDoctors();
    setDoctors(data);
    setFiltered(data);
  };

  const applyFilter = () => {
    let temp = [...doctors]; // ✅ copy array

    // 🔹 Filter by mode
    if (mode) {
      temp = temp.filter(d => d.mode === mode);
    }

    // 🔹 Filter by specialization
    if (specialization) {
      temp = temp.filter(d =>
        d.specialization.toLowerCase().includes(specialization.toLowerCase())
      );
    }

    // 🔥 Sorting logic (NEW)
    if (sort === 'LOW') {
      temp.sort((a, b) => a.fee - b.fee);
    } else if (sort === 'HIGH') {
      temp.sort((a, b) => b.fee - a.fee);
    }

    setFiltered(temp);
  };

  return (
    <>
      <Navbar />

      <div className="patient">
        <h2>Patient Dashboard</h2>

        <div className="filters">
          {/* Mode Filter */}
          <select onChange={(e) => setMode(e.target.value)}>
            <option value="">All Modes</option>
            <option value="ONLINE">Online</option>
            <option value="OFFLINE">Offline</option>
          </select>

          {/* Specialization Filter */}
          <input
            placeholder="Specialization"
            onChange={(e) => setSpecialization(e.target.value)}
          />

          {/* Sort */}
          <select onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort By</option>
            <option value="LOW">Fee: Low → High</option>
            <option value="HIGH">Fee: High → Low</option>
          </select>

          <button onClick={applyFilter}>Apply</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
              <th>Mode</th>
              <th>Fee</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(doc => (
              <tr
                key={doc.id}
                onClick={() => navigate(`/patient/book/${doc.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <td>{doc.name}</td>
                <td>{doc.specialization}</td>
                <td>{doc.mode}</td>
                <td>{doc.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
};

export default Patient;