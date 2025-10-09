import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../../components/Footer/Footer";

export default function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sortOption, setSortOption] = useState("");
  const [showModal, setShowModal] = useState(true);
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        const updatedData = data.map((p) => ({
          _id: p._id || p.id,
          name: p.name || "Unnamed",
          category: p.category || "Unknown",
          type: p.type || "Unknown",
          price: p.price || 0,
          image: p.image || "placeholder.png",
          createdAt: p.createdAt || new Date().toISOString(),
          isClassic: p.isClassic || false,
        }));
        setProducts(updatedData);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  const categoryOptions = ["All", "Snacks", "Main Course", "Veg", "Non-Veg"];

  const filteredProducts = products
    .filter((p) => {
      if (!p) return false;
      if (categoryFilter === "All") return true;
      return (
        p.category.toLowerCase() === categoryFilter.toLowerCase() ||
        p.type.toLowerCase() === categoryFilter.toLowerCase()
      );
    })
    .sort((a, b) => {
      if (sortOption === "low") return a.price - b.price;
      if (sortOption === "high") return b.price - a.price;
      return 0;
    });

  const newArrivals = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  const oldButGold = products.filter((p) => p.isClassic).slice(0, 4);

  const heroImages = [
    {
      url: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80",
      title: "Fresh & Frozen Foods Delivered",
      subtitle: "Delicious meals, frozen and ready to enjoy at home.",
    },
    {
      url: "/images/paneerwrap.png",
      title: "Quick & Delicious",
      subtitle: "Ready-to-eat meals at your doorstep.",
    },
    {
      url: "/images/hero-section.png",
      title: "Tasty & Healthy",
      subtitle: "Explore a variety of frozen delights for every meal.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleContinue = () => {
    if (!userName || !userPhone) {
      alert("Please enter both name and phone number!");
      return;
    }
    setShowModal(false);
  };

  // Animations
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const zoomIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  };

  return (
    <div className="container mx-auto px-4 py-10 relative">
      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-lg shadow-lg p-6 w-96 max-w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-orange-600 mb-4">
                Welcome!
              </h2>
              <p className="mb-4 text-gray-700">
                Please enter your details to continue.
              </p>
              <input
                type="text"
                placeholder="Your Name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <motion.button
                onClick={handleContinue}
                className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Continue
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Carousel */}
      <div className="relative rounded-lg overflow-hidden mb-10 shadow-lg">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={heroImages[currentSlide].url}
            alt={heroImages[currentSlide].title}
            className="w-full h-96 object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
          />
        </AnimatePresence>
        <motion.div
          className="absolute top-1/2 left-10 transform -translate-y-1/2"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
            {heroImages[currentSlide].title}
          </h1>
          <p className="text-white mb-6 drop-shadow-lg max-w-md">
            {heroImages[currentSlide].subtitle}
          </p>
          <motion.button
            onClick={() => navigate("/products")}
            className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold"
            whileHover={{ scale: 1.05 }}
          >
            Shop Now
          </motion.button>
        </motion.div>
      </div>

      {/* New Arrivals */}
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-3xl font-bold text-orange-600 mb-6 text-center"
      >
        🆕 New Arrivals
      </motion.h2>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-14"
        variants={zoomIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {newArrivals.map((product, i) => (
          <motion.div
            key={product._id}
            className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer relative"
            onClick={() => navigate(`/products/${product._id}`)}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: i * 0.1 }}
          >
            <img
              src={`/images/${product.image}`}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <span className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 text-xs rounded">
              New
            </span>
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.category}</p>
              <span className="font-bold text-orange-500">₹{product.price}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Old but Gold */}
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-3xl font-bold text-orange-600 mb-6 text-center"
      >
        ⭐ VKK's All Stars!
      </motion.h2>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-14"
        variants={zoomIn}
        initial="hidden"
        whileInView="visible"
      >
        {oldButGold.map((product, i) => (
          <motion.div
            key={product._id}
            className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer relative"
            onClick={() => navigate(`/products/${product._id}`)}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: i * 0.1 }}
          >
            <img
              src={`/images/${product.image}`}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <span className="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 text-xs rounded">
              Classic
            </span>
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.category}</p>
              <span className="font-bold text-orange-500">₹{product.price}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Filter Section */}
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        className="text-2xl font-bold text-orange-600 mb-4"
      >
        Filter Products
      </motion.h2>
      <div className="flex gap-4 flex-wrap mb-4">
        {categoryOptions.map((cat) => (
          <motion.button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-2 rounded-full font-semibold border-2 ${
              categoryFilter === cat
                ? "bg-orange-500 text-white border-orange-500"
                : "bg-white text-orange-600 border-orange-500 hover:bg-orange-100"
            }`}
            whileHover={{ scale: 1.1 }}
          >
            {cat}
          </motion.button>
        ))}
        <motion.select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 ml-4"
          whileHover={{ scale: 1.05 }}
        >
          <option value="">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </motion.select>
      </div>

      {/* All Products */}
      <h2 className="text-2xl font-bold text-orange-600 mb-6">
        {filteredProducts.length === 0 ? "No products found" : "All Products"}
      </h2>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-10"
        variants={zoomIn}
        initial="hidden"
        whileInView="visible"
      >
        {filteredProducts.map((product, i) => (
          <motion.div
            key={product._id}
            className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer"
            onClick={() => navigate(`/products/${product._id}`)}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: i * 0.05 }}
          >
            <img
              src={`/images/${product.image}`}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.category}</p>
              <span className="font-bold text-orange-500">₹{product.price}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <Footer />
    </div>
  );
}
