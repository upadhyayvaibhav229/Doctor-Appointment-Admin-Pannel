import React, { useState } from "react";
import { toast } from "react-toastify";
import "../App.css";

const Login = () => {
  const [state, setState] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = (e) => {
    e.preventDefault();
    setLoading(true);

    // Fake auth delay
    setTimeout(() => {
      if (!email || !password) {
        toast.error("Please enter email and password");
        setLoading(false);
        return;
      }

      // Fake success login
      toast.success(`${state} login successful`);

      // Optional: store fake token
      localStorage.setItem("adminToken", "frontend-demo-token");

      // Redirect
      window.location.href = "/";
    }, 1200);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-blue-500">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col justify-center items-center min-h-[80vh] bg-gray-100"
    >
      <div className="flex flex-col gap-4 p-6 bg-white shadow-md rounded-lg min-w-[400px]">
        <p className="text-2xl font-semibold text-center">
          <span className="text-blue-700">{state}</span> Login
        </p>

        <div className="flex flex-col gap-2">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-md p-2 w-full"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-md p-2 w-full"
          />
        </div>

        <button
          type="submit"
          className="bg-[#5f6FFF] text-white py-2 px-4 rounded-md"
        >
          Login
        </button>

        <div className="flex justify-between items-center mt-4 text-sm">
          {state === "Admin" ? (
            <p>
              Doctor Login?{" "}
              <span
                onClick={() => setState("Doctor")}
                className="text-blue-700 cursor-pointer"
              >
                click here
              </span>
            </p>
          ) : (
            <p>
              Admin Login?{" "}
              <span
                onClick={() => setState("Admin")}
                className="text-blue-700 cursor-pointer"
              >
                click here
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
};

export default Login;
  