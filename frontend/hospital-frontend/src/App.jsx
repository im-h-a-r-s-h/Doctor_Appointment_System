import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Admin from './pages/Admin/Admin';
import Doctor from './pages/Doctor/Doctor';
import Patient from './pages/Patient/Patient';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import { AuthProvider } from './utils/AuthContext';
import BookAppointment from './pages/Patient/BookAppointment';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/patient/book/:id' element={
  <ProtectedRoute role='PATIENT'>
    <BookAppointment />
  </ProtectedRoute>
} />
          <Route path='/' element={<Login />} />

          <Route path='/admin' element={
            <ProtectedRoute role='ADMIN'><Admin /></ProtectedRoute>
          } />

          <Route path='/doctor' element={
            <ProtectedRoute role='DOCTOR'><Doctor /></ProtectedRoute>
          } />

          <Route path='/patient' element={
            <ProtectedRoute role='PATIENT'><Patient /></ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
