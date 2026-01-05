import React from "react";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <h1 className="text-2xl font-semibold text-gray-800">
        Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Total Users</p>
          <h2 className="text-2xl font-bold text-gray-800">120</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Total Orders</p>
          <h2 className="text-2xl font-bold text-gray-800">75</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Revenue</p>
          <h2 className="text-2xl font-bold text-gray-800">₹45,000</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Pending</p>
          <h2 className="text-2xl font-bold text-gray-800">8</h2>
        </div>
      </div>

      {/* Recent Section */}
      <div className="bg-white rounded-xl shadow p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Recent Activity
        </h3>
        <p className="text-sm text-gray-500">
          No recent activity available.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
