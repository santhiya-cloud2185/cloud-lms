import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import Courses from "../pages/Courses";

import MainLayout from "../layouts/MainLayout";

export default function AppRoutes() {
  return (
    <Routes>

      {/* 🔴 PUBLIC PAGES (NO LAYOUT) */}
      
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* 🟢 APP PAGES (WITH LAYOUT) */}
      <Route element={<MainLayout />}>
  <Route path="/" element={<Home />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/courses" element={<Courses />} />
</Route>

    </Routes>
  );
}