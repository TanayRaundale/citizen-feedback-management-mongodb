import React, { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const location = useLocation();

  // Runs on every route change
  useEffect(() => {
    console.log(user);
    if (!user) {
      alert("⚠️ Please login to access this page.");
    }
  }, [user, location]);

  if (!user) {
    return <Navigate to="/userlogin" replace />;
  }

  return children;
};

export default ProtectedRoute;
