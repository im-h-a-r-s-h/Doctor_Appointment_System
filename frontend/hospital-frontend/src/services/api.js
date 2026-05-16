
export const API = 'http://localhost:8081';

export const login = async (data) => {
  const res = await fetch(API + '/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  const token = await res.text();

  if (token && token !== 'Invalid Credentials') {
    localStorage.setItem('token', token);
    // Decode JWT payload properly
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    localStorage.setItem('user', JSON.stringify(decoded));
  }

  return token;
};

export const getToken = () => localStorage.getItem('token');

// ✅ GET DOCTORS
export const getDoctors = async () => {
  const token = getToken();
  const res = await fetch(API + '/admin/doctors', {
    headers: { 'Authorization': 'Bearer ' + token }
  });
  return res.json();
};

// ✅ BOOK APPOINTMENT
const getUserIdFromStorage = () => {
  try {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    return user?.id || user?.userId || user?.sub || null;
  } catch (error) {
    return null;
  }
};

export const bookAppointment = async (data) => {
  const token = getToken();
  const res = await fetch(API + '/appointments', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const getDoctorAppointments = async () => {
  const token = getToken();
  const doctorId = getUserIdFromStorage();
  if (!doctorId) {
    throw new Error('Doctor ID not found in stored user token');
  }

  const res = await fetch(`${API}/doctor/appointments/${doctorId}`, {
    headers: { 'Authorization': 'Bearer ' + token }
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Failed to fetch doctor appointments: ${error}`);
  }

  return res.json();
};

