
import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useSelector(
    (state) => state.auth
  );

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/welcome" replace />;
  }

  return children;
};

export default ProtectedRoute;
