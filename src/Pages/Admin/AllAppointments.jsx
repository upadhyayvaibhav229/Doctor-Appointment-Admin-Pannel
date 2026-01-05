import React, { useState } from "react";

const AllAppointments = () => {
  const [appointments] = useState([
    {
      id: 1,
      patient: "Rahul Sharma",
      doctor: "Dr. Amit Verma",
      date: "2026-01-08",
      time: "10:30 AM",
      status: "Pending",
    },
    {
      id: 2,
      patient: "Neha Gupta",
      doctor: "Dr. Priya Singh",
      date: "2026-01-09",
      time: "01:00 PM",
      status: "Confirmed",
    },
    {
      id: 3,
      patient: "Aman Kumar",
      doctor: "Dr. Rohan Mehta",
      date: "2026-01-10",
      time: "04:15 PM",
      status: "Cancelled",
    },
  ]);

  const statusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <h1 className="text-2xl font-semibold text-gray-800">
        All Appointments
      </h1>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left">Patient</th>
              <th className="px-4 py-3 text-left">Doctor</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Time</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((item) => (
              <tr
                key={item.id}
                className="border-b last:border-none hover:bg-gray-50"
              >
                <td className="px-4 py-3">{item.patient}</td>
                <td className="px-4 py-3">{item.doctor}</td>
                <td className="px-4 py-3">{item.date}</td>
                <td className="px-4 py-3">{item.time}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3 space-x-2">
                  <button className="text-blue-600 hover:underline">
                    View
                  </button>
                  <button className="text-red-600 hover:underline">
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllAppointments;
