import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cart, setCart } = useContext(CartContext);
  const navigate = useNavigate();

  const paths = ["/", "/signup", "/login", "/orders", "/cart"];
  const names = ["Home", "Signup", "Login", "Orders", `Cart (${cart.length})`];

  const handleLogout = () => {
    localStorage.removeItem("user"); 
    localStorage.removeItem("currentUserOrders"); 
    setCart([]); 
    navigate("/login");
  };

  return (
    <nav className="bg-pink-600 text-white p-4 shadow-md">
      <div className="flex justify-between items-center">
         <img src="/images/logo.svg" alt="Patola Hub" className="h-10 mr-2" />

        {/* <h1 className="text-2xl font-bold tracking-wide">Patola_Hub</h1> */}

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl transition-transform duration-300 active:scale-90"
        >
          {open ? "✕" : "☰"}
        </button>

        <ul className="hidden md:flex gap-6 items-center">
          {paths.map((path, i) => (
            <li key={i}>
              <Link
                to={path}
                className="relative px-3 py-2 transition-all duration-300 hover:text-yellow-300 
                  after:content-[''] after:absolute after:left-0 after:bottom-0 
                  after:w-0 after:h-[2px] after:bg-yellow-300 
                  after:transition-all after:duration-300 hover:after:w-full"
              >
                {names[i]}
              </Link>
            </li>
          ))}
          <li>
            <button
              onClick={handleLogout}
              className="ml-4 px-3 py-2 rounded bg-red-600 hover:bg-red-700 transition"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-3 bg-pink-500 p-4 rounded-lg shadow-lg">
          {paths.map((path, i) => (
            <li key={i}>
              <Link
                to={path}
                onClick={() => setOpen(false)}
                className="block px-4 py-2 rounded-md transition-all duration-300 
                  hover:bg-white hover:text-pink-600 active:scale-95"
              >
                {names[i]}
              </Link>
            </li>
          ))}
          <li>
            <button
              onClick={() => {
                handleLogout();
                setOpen(false);
              }}
              className="block px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 transition"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}