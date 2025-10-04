import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // If the user is not logged in, redirect them to the login page.
    // We also save the location they were trying to access, so we can
    // redirect them back there after they log in.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If the user is logged in, render the component that was passed in (e.g., the Dashboard)
  return children;
};

export default PrivateRoute;