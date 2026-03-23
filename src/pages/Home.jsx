import { useEffect, useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [addedId, setAddedId] = useState(null);
  const { cart, setCart } = useContext(CartContext);
  const productsRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const patolaProducts = [
      { id: 1, title: "Red Patola Saree", price: 12000, image: "/images/patola1.jpg" },
      { id: 2, title: "Blue Patola Saree", price: 15000, image: "/images/patola2.jpg" },
      { id: 3, title: "Green Patola Saree", price: 13000, image: "/images/patola3.jpg" },
      { id: 4, title: "Pink Patola Saree", price: 14000, image: "/images/patola4.jpg" },
      { id: 5, title: "Orange Patola Saree", price: 12500, image: "/images/patola5.jpg" },
      { id: 6, title: "Purple Patola Saree", price: 15500, image: "/images/patola6.jpg" },
      { id: 7, title: "Yellow Patola Saree", price: 13500, image: "/images/patola7.jpg" },
      { id: 8, title: "Multicolor Patola Saree", price: 16000, image: "/images/patola8.jpg" },
      { id: 9, title: "Royal Black Patola", price: 17000, image: "/images/patola9.jpg" },
      { id: 10, title: "Golden Border Patola", price: 18000, image: "/images/patola10.jpg" },
      { id: 11, title: "Sky Blue Patola", price: 14500, image: "/images/patola11.jpg" },
      { id: 12, title: "Peach Designer Patola", price: 15500, image: "/images/patola12.jpg" },
      { id: 13, title: "Wine Color Patola", price: 16500, image: "/images/patola13.jpg" },
      { id: 14, title: "Silk Heritage Patola", price: 20000, image: "/images/patola14.jpg" },
      { id: 15, title: "Traditional Red-Green", price: 17500, image: "/images/patola15.jpg" },
      { id: 16, title: "Premium Bridal Patola", price: 22000, image: "/images/patola16.jpg" },
    ];

    setProducts(patolaProducts);
  }, []);

  const scrollToProducts = () => {
    productsRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const addToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      navigate("/login");
      return;
    }

    setCart([...cart, product]);

    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div>
      <div
        className="relative h-[85vh] flex items-center justify-center text-center"
        style={{
          backgroundImage: "url('/images/patola_hd.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>

        <div className="relative z-10 text-white px-6 backdrop-blur-sm p-8 rounded-xl">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 animate-pulse">
            Patola Hub ✨
          </h1>

          <p className="text-lg mb-6 opacity-90">
            Luxury Sarees for Royal You 👑
          </p>

          <button
            onClick={scrollToProducts}
            className="bg-pink-600 px-6 py-3 rounded-full font-semibold shadow-lg 
                       hover:bg-pink-700 hover:scale-105 transition-all duration-300"
          >
            Explore Collection
          </button>
        </div>
      </div>

     
      <div ref={productsRef} className="p-8 bg-gray-50">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
          Exclusive Patola Collection
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <div
              key={p.id}
              className="group bg-white rounded-xl shadow-md overflow-hidden relative hover:shadow-xl transition-all duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex justify-center items-center transition duration-300">
                <button
                  onClick={() => addToCart(p)}
                  className="bg-white text-pink-600 px-5 py-2 rounded-full font-semibold transform translate-y-10 group-hover:translate-y-0 transition duration-300"
                >
                  Add to Cart
                </button>
              </div>

            
              <div className="p-4">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="text-pink-600 font-bold mt-2">₹{p.price}</p>
              </div>

              {addedId === p.id && (
                <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 text-sm rounded-full animate-bounce">
                  ✓ Added
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}