import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Retrieve the current user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  // Check if the user is authenticated
  if (!user) {
    // If not authenticated, redirect to the sign-in page
    return <Navigate to="/signin" replace />;
  }

  // If authenticated, render the children (protected component)
  return children;
};

export default ProtectedRoute;
