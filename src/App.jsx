import React from "react";
import { ToastContainer } from "react-toastify";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import { Outlet } from "react-router-dom";

const App = () => {
  return (
    <div className="min-h-screen bg-[#F8F9FD]">
      <ToastContainer />
      <Navbar />

      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default App;
