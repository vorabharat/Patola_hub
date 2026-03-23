import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return; 

    const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const userOrders = allOrders.filter(
      (order) => order.email === user.email
    );

    setOrders(userOrders);
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-3xl mb-6 font-bold text-center text-pink-600">
        My Orders
      </h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          No orders found
          please Login  First
        </p>
        
      ) : (
        <div className="grid gap-6">
          {orders.map((order, index) => (
            <div
              key={index}
              className="bg-white border-l-4 border-pink-600 p-5 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex justify-between items-center mb-3">
                <p className="text-gray-500 text-sm">{order.date}</p>
                <p className="text-green-600 font-semibold text-lg">
                  Total: ₹{order.total}
                </p>
              </div>

              <p className="mb-2 font-medium text-gray-700">
                Delivery Address:
              </p>
              <p className="mb-3 text-gray-600">{order.address}</p>

              <p className="font-medium text-gray-700 mb-2">Items:</p>
              <ul className="list-disc list-inside text-gray-600">
                {order.items.map((item, i) => (
                  <li key={i}>{item.title}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}