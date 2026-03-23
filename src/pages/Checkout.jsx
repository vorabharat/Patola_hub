import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart, setCart } = useContext(CartContext);
  const [address, setAddress] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    if (!address || !cardNumber) {
      alert("Fill all fields!");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first!");
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const newOrder = {
      email: user.email,
      items: cart,
      total,
      address,
      date: new Date().toLocaleString(),
    };

    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    existingOrders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(existingOrders));

    alert("Order Placed Successfully!");

    setCart([]);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold">Order Placed 🎉</h2>
        <p>Delivery Address: {address}</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl mb-4 font-bold">Checkout</h2>

      <input
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="border p-2 w-full mb-3 rounded"
      />

      <input
        placeholder="Card Number"
        value={cardNumber}
        onChange={(e) => setCardNumber(e.target.value)}
        className="border p-2 w-full mb-3 rounded"
      />

      <button
        onClick={handlePlaceOrder}
        className="bg-green-600 text-white w-full py-2 rounded"
      >
        Place Order
      </button>
    </div>
  );
}