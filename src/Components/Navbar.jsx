import React from "react";
// import { assets } from "../../assets/assets/assets";

import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets_admin/assets";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove fake auth token
    localStorage.removeItem("adminToken");

    toast.success("Logged out successfully");

    // Redirect to login page
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-between text-sm py-4 px-4 border-b border-gray-400">
      <div className="flex items-center gap-2">
        <img className="w-44 cursor-pointer" src={assets.logo} alt="logo" />
        <p className="text-[#5f6FFF] border rounded-full px-3 mt-3">
          Admin
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="bg-[#5f6FFF] text-white py-2 px-8 rounded-full text-md"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
