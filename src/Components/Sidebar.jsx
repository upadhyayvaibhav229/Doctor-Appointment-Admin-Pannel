import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets_admin/assets";

const Sidebar = () => {
  return (
    <div className="min-h-screen bg-white border-r md:w-72">
      <ul className="flex flex-col items-start gap-3">
        <NavLink
          to="/admin-dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 w-full cursor-pointer ${
              isActive
                ? "bg-[#F2F3FF] border-r-4 border-[#5f6FFF]"
                : "text-[#1F2937]"
            }`
          }
        >
          <img src={assets.home_icon} alt="" />
          <p className="hidden md:block">Dashboard</p>
        </NavLink>

        <NavLink
          to="/all-appointments"
          className={({ isActive }) =>
            `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 w-full cursor-pointer ${
              isActive
                ? "bg-[#F2F3FF] border-r-4 border-[#5f6FFF]"
                : "text-[#1F2937]"
            }`
          }
        >
          <img src={assets.appointment_icon} alt="" />
          <p className="hidden md:block">Appointments</p>
        </NavLink>

        <NavLink
          to="/addDoctor"
          className={({ isActive }) =>
            `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 w-full cursor-pointer ${
              isActive
                ? "bg-[#F2F3FF] border-r-4 border-[#5f6FFF]"
                : "text-[#1F2937]"
            }`
          }
        >
          <img src={assets.add_icon} alt="" />
          <p className="hidden md:block">Add Doctor</p>
        </NavLink>

        <NavLink
          to="/doctors-list"
          className={({ isActive }) =>
            `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 w-full cursor-pointer ${
              isActive
                ? "bg-[#F2F3FF] border-r-4 border-[#5f6FFF]"
                : "text-[#1F2937]"
            }`
          }
        >
          <img src={assets.people_icon} alt="" />
          <p className="hidden md:block">Doctor Lists</p>
        </NavLink>
      </ul>
    </div>
  );
};

export default Sidebar;
