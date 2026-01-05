import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import Login from "./Pages/Login.jsx";
import Dashboard from "./Pages/Admin/Dashboard.jsx";
import AllAppointments from "./Pages/Admin/AllAppointments.jsx";
import DoctorList from "./Pages/Admin/DoctorList.jsx";
import AddDoctor from "./Pages/Admin/AddDoctor.jsx";

// import AdminLayout from "./Layouts/AdminLayout.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";

import DoctorProvider from "./Contexts/DoctorContext.jsx";
import AppProvider from "./Contexts/AppContext.jsx";
import AdminProvider from "./Contexts/AdminContext.jsx";
import AdminLayout from "./Pages/Admin/AdminLayout.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Admin Routes */}
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/admin-dashboard" element={<Dashboard />} />
        <Route path="/all-appointments" element={<AllAppointments />} />
        <Route path="/doctors-list" element={<DoctorList />} />
        <Route path="/addDoctor" element={<AddDoctor />} />
      </Route>
    </>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AdminProvider>
      <DoctorProvider>
        <AppProvider>
          <RouterProvider router={router} />
        </AppProvider>
      </DoctorProvider>
    </AdminProvider>
  </StrictMode>
);
