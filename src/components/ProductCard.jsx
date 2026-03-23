import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border p-4 rounded shadow hover:scale-105 transition-transform duration-200">
      <img src={product.image} className="h-48 w-full object-cover mb-2 rounded" />
      <h2 className="text-lg font-bold">{product.title}</h2>
      <p className="text-pink-600 font-semibold mt-1">₹{product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="bg-pink-600 text-white px-4 py-2 mt-2 rounded hover:bg-pink-700 transition w-full"
      >
        Add to Cart
      </button>
    </div>
  );
}