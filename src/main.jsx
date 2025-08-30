import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import Layout from "./components/layout/Layout";
import Login from "./components/public/Login";
import Register from "./components/public/Register";
import Queues from "./components/user/Queues";
import AdminQueues from "./components/admin/Queues";
import UserLayout from "./components/layout/userLayout";
import CreateQueue from "./components/user/CreateQueue";
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./components/admin/Dashboard";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={"/login"} />} />
        <Route element={<Layout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* user route */}
        <Route path="/queues" element={<UserLayout />}>
          <Route index element={<Queues />} />
          <Route path="add" element={<CreateQueue />} />
        </Route>

        {/* admin route */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="queues" element={<AdminQueues />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
