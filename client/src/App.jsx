import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RegisterStudent from './pages/RegisterStudent';
import RegisterStaff from './pages/RegisterStaff';
import StudentDashboard from './pages/StudentDashboard';
import StaffDashboard from './pages/StaffDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import News from './pages/News';

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />     
      <Route path="/contact" element={<Contact />} /> 
      <Route path="/news" element={<News />} />       

      {/* Auth Pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register/student" element={<RegisterStudent />} />
      <Route path="/register/staff" element={<RegisterStaff />} />

      {/* Dashboards */}
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/staff" element={<StaffDashboard />} />
    </Routes>
  );
}

export default App;