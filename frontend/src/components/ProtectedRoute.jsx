import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Ambil token dari localStorage
  const token = localStorage.getItem('token'); 

  // Jika token tidak ada, arahkan kembali ke halaman login
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Jika token ada, izinkan akses ke children (komponen yang dilindungi)
  return children;
};

export default ProtectedRoute;
