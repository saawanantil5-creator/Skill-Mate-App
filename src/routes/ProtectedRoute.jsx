import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// For now dummy auth check - to be replaced with real auth context later
const useAuth = () => {
  const token = localStorage.getItem("skillmate-token");
  return token ? true : false;
};

const ProtectedRoute = () => {
  const isAuth = useAuth();

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
