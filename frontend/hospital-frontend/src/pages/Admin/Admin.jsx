import { useEffect, useState } from 'react';
import { getDoctors } from '../../services/api';
import './Admin.css';

import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

const Admin = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    getDoctors().then(setDoctors);
  }, []);

  return (
    <>
      <Navbar />

      <div className="admin">
        <h2>Admin Dashboard</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map(d => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{d.specialization}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
};

export default Admin;