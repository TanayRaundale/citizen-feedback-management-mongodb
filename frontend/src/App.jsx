import React from "react";
import { Routes, Route } from "react-router-dom";
import FeedbackForm from "./components/FeedbackForm";
import UserHistory from "./components/UserHistory";
import UserLogin from "./components/UserLogin";
import UserRegister from "./components/UserRegister";
import AdminRegister from "./components/AdminRegsiter";
import AdminLogin from "./components/AdminLogin";
import AdminHome from "./components/AdminHome";
import HomePage from "./components/HomePage";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFoundPage from "./components/NotFoundPage";
const App = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/userlogin" element={<UserLogin />} />
      <Route path="/useregister" element={<UserRegister />} />
      <Route path="/adminhome" element={<AdminHome />} />
      <Route path="/adminregister" element={<AdminRegister />} />
      <Route path="/adminlogin" element={<AdminLogin />} />


      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/feedback" element={<FeedbackForm />} />
        <Route path="/history" element={<UserHistory />} />
          </Route>
          
        <Route path="*" element={<NotFoundPage />} />
    
    </Routes>
  );
};

export default App;
