import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import MapPage from './pages/MapPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Statistics from './pages/Statistics';
import './index.css';
import './styles/animations.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MapPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/statistics" element={<Statistics />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
