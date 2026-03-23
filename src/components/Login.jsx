import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      savedUser.email === form.email &&
      savedUser.password === form.password
    ) {
      alert("Login Successful!");
      navigate("/"); 
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-pink-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl mb-4 text-center font-bold text-pink-600">
          Login
        </h2>

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="border p-2 mb-3 w-full rounded"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="border p-2 mb-4 w-full rounded"
        />

        <button className="bg-pink-600 text-white w-full py-2 rounded">
          Login
        </button>
       

        <p className="text-center mt-4 text-sm">
          Don't have an account?
        </p>

        <button
          type="button"
          onClick={() => navigate("/signup")}
          className="mt-2 w-full border border-pink-600 text-pink-600 py-2 rounded hover:bg-pink-100"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}