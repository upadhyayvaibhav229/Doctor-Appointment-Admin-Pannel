import { Outlet } from "react-router-dom";
import Sidebar from "../../Components/Sidebar";
import Navbar from "../../Components/Navbar";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-[#F8F9FD]">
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

export default AdminLayout;
