import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, setCart } = useContext(CartContext);

  const [showForm, setShowForm] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const [userDetails, setUserDetails] = useState({
    name: "",
    address: "",
  });

  const handlePayment = () => {
    setShowForm(true); 
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!userDetails.name || !userDetails.address) {
      alert("Please fill all details");
      return;
    }

    setShowForm(false);
    setShowScanner(true); 
  };

  const handleConfirmPayment = () => {
    alert("Payment Successful! Order placed.");

    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      const orders = JSON.parse(localStorage.getItem("orders")) || [];

      const newOrder = {
        email: user.email,
        date: new Date().toLocaleString(),
        total: cart.reduce((a, b) => a + b.price, 0),
        items: cart,
        name: userDetails.name,
        address: userDetails.address,
      };

      localStorage.setItem("orders", JSON.stringify([...orders, newOrder]));
    }

    setCart([]);
    setShowScanner(false);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl mb-4 font-bold text-center">Cart</h2>

      {cart.length === 0 ? (
        <p className="text-center text-gray-500">Your cart is empty</p>
      ) : (
        cart.map((item, i) => (
          <div
            key={i}
            className="border p-3 mb-2 rounded shadow flex justify-between"
          >
            <p className="font-semibold">{item.title}</p>
            <p className="text-pink-600 font-bold">₹{item.price}</p>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <button
          onClick={handlePayment}
          className="block mt-6 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Pay Now
        </button>
      )}

      
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <form
            onSubmit={handleFormSubmit}
            className="bg-white p-6 rounded shadow-lg max-w-sm w-full"
          >
            <h3 className="text-xl font-bold mb-4 text-center">
              Enter Details
            </h3>

            <input
              type="text"
              placeholder="Full Name"
              className="border p-2 mb-3 w-full rounded"
              onChange={(e) =>
                setUserDetails({ ...userDetails, name: e.target.value })
              }
            />

            <textarea
              placeholder="Address"
              className="border p-2 mb-4 w-full rounded"
              onChange={(e) =>
                setUserDetails({ ...userDetails, address: e.target.value })
              }
            />

            <button className="bg-green-600 text-white w-full py-2 rounded mb-2">
              Continue to Pay
            </button>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="bg-red-500 text-white w-full py-2 rounded"
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      
      {showScanner && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full text-center">
            <h3 className="text-xl font-bold mb-4">Scan QR to Pay</h3>

            <img
              src="/images/scanner.jpg"
              alt="scanner"
              className="mx-auto mb-4 w-full h-auto object-contain"
            />

            <button
              onClick={handleConfirmPayment}
              className="bg-green-600 text-white px-4 py-2 rounded mr-2"
            >
              Confirm Payment
            </button>

            <button
              onClick={() => setShowScanner(false)}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}