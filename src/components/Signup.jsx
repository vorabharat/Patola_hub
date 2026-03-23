// import { useState } from "react";

// export default function Signup() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!form.name || !form.email || !form.password) {
//       alert("Fill all fields");
//       return;
//     }

//     localStorage.setItem("user", JSON.stringify(form));
//     alert("Signup Successful!");
//   };

//   return (
//     <div className="flex justify-center items-center h-screen bg-pink-100">
//       <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-80">
//         <h2 className="text-xl mb-4 text-center font-bold text-pink-600">
//           Signup
//         </h2>

//         <input name="name" placeholder="Name" onChange={handleChange} className="border p-2 mb-3 w-full rounded" />
//         <input name="email" placeholder="Email" onChange={handleChange} className="border p-2 mb-3 w-full rounded" />
//         <input name="password" type="password" placeholder="Password" onChange={handleChange} className="border p-2 mb-4 w-full rounded" />

//         <button className="bg-pink-600 text-white w-full py-2 rounded">
//           Signup
//         </button>
//       </form>
//     </div>
//   );
// }





import { useState } from "react";
import { useNavigate } from "react-router-dom"; // React Router hook

export default function Signup() {
  const navigate = useNavigate(); // navigate function
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(form));
    alert("Signup Successful!");

    // Redirect to login page after signup
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-pink-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl mb-4 text-center font-bold text-pink-600">
          Signup
        </h2>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="border p-2 mb-3 w-full rounded"
        />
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

        <button className="bg-pink-600 hover:bg-pink-700 text-white w-full py-2 rounded mb-3">
          Signup
        </button>

        
        <button
          type="button"
          onClick={() => navigate("/login")}
          className=" border border-pink-600 text-pink-600 py-2 rounded hover:bg-pink-100 w-full"
        >
          Login
        </button>
      </form>
    </div>
  );
}