import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets_admin/assets";

const DoctorList = () => {
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setDoctors([
        {
          _id: "1",
          name: "Dr. Amit Verma",
          specialization: "Cardiologist",
          image: assets.doc1,
          availability: true,
        },
        {
          _id: "2",
          name: "Dr. Ajay Singh",
          specialization: "Dermatologist",
          image: assets.doc2,
          availability: false,
        },
        {
          _id: "3",
          name: "Dr. Avani Mehta",
          specialization: "Orthopedic",
          image: assets.doc3,
          availability: true,
        },
        {
          _id: "4",
          name: "Dr. vaibhav Mehta",
          specialization: "Orthopedic",
          image: assets.doc1,
          availability: true,
        },
        {
          _id: "5",
          name: "Dr. Ritika Mehta",
          specialization: "Orthopedic",
          image: assets.doc3,
          availability: true,
        },
        {
          _id: "3",
          name: "Dr. Rohan",
          specialization: "Orthopedic",
          image: assets.doc2,
          availability: true,
        },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  const changeAvailability = (id, value) => {
    setDoctors((prev) =>
      prev.map((doc) =>
        doc._id === id ? { ...doc, availability: value } : doc
      )
    );
  };

  return (
    <div className="m-5 max-h-[90vh] overflow-y-auto">
      <h1 className="text-xl font-semibold text-indigo-700 mb-4">
        Doctor List
      </h1>

      {loading ? (
        <p className="text-gray-500">Loading doctors...</p>
      ) : doctors.length === 0 ? (
        <p className="text-red-500">No doctors found.</p>
      ) : (
        <div className="flex flex-wrap gap-5">
          {doctors.map((item) => (
            <div
              key={item._id}
              className="group max-w-64 w-full sm:w-[280px] border border-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="overflow-hidden cursor-pointer bg-indigo-50 group-hover:bg-indigo-500">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/300x180?text=No+Image")
                  }
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-4 flex flex-col gap-1">
                <p className="font-bold text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-600">
                  {item.specialization}
                </p>

                <label className="flex items-center gap-2 text-sm mt-3">
                  <input
                    type="checkbox"
                    checked={item.availability}
                    onChange={(e) =>
                      changeAvailability(item._id, e.target.checked)
                    }
                    className="accent-indigo-600"
                  />
                  <span
                    className={
                      item.availability
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    {item.availability
                      ? "Available"
                      : "Not available"}
                  </span>
                </label>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorList;
