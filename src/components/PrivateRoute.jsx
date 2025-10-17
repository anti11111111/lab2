import React from 'react';
import { Navigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

function PrivateRoute({ children }) {
  const { user } = useApp();
  
  return user ? children : <Navigate to="/login" replace />;
}

export default PrivateRoute;