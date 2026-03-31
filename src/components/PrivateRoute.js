import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ display:'flex', justifyContent:'center', marginTop: 80 }}><div className="spinner" style={{ borderColor: '#2563EB', borderTopColor: 'transparent', width: 32, height: 32, border: '3px solid' }} /></div>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to={`/${user.role.toLowerCase()}`} />;
  return children;
};

export default PrivateRoute;
