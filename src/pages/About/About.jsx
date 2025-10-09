import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

function About() {
  const values = [
    {
      title: "Quality First",
      desc: "We maintain the highest standards to deliver only the best frozen products.",
      icon: "🥇",
    },
    {
      title: "Sustainability",
      desc: "Eco-friendly sourcing and packaging to protect our planet.",
      icon: "🌍",
    },
    {
      title: "Customer Satisfaction",
      desc: "Your happiness is our biggest reward — we listen, improve, and serve.",
      icon: "❤️",
    },
    {
      title: "Innovation",
      desc: "Bringing creative frozen solutions for modern kitchens.",
      icon: "💡",
    },
    {
      title: "Freshness Guaranteed",
      desc: "Every product is carefully preserved to retain its natural goodness.",
      icon: "❄️",
    },
    {
      title: "Trust & Transparency",
      desc: "Honest practices, no hidden ingredients, full transparency.",
      icon: "🤝",
    },
  ];

  const stats = [
    { number: "500+", label: "Products" },
    { number: "10K+", label: "Happy Customers" },
    { number: "100+", label: "Trusted Partners" },
    { number: "5+", label: "Years of Excellence" },
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 pt-24 pb-16 px-6 md:px-20">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-orange-600 drop-shadow-lg">
            About <span className="text-yellow-500">FrozenFoods</span>
          </h1>
          <p className="text-gray-600 mt-6 text-xl md:text-2xl max-w-3xl mx-auto">
            Bringing freshness, quality, and convenience to your kitchen — one frozen delight at a time.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img
              src="/images/Picture1.jpg"
              alt="Frozen foods"
              className="rounded-3xl shadow-2xl w-full max-w-lg"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-orange-600 mb-4">
              Our Story
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4 text-lg">
              FrozenFoods began with a simple mission — to make nutritious and delicious meals available anytime, anywhere. From farm-fresh produce to perfectly preserved meals, our commitment to quality has made us a trusted choice in every household.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4 text-lg">
              We blend innovation with sustainability, ensuring that every product you enjoy is both tasty and responsibly sourced.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Our team works tirelessly to bring you convenience without compromising on health and flavor.
            </p>

            <div className="mt-6">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white font-semibold px-8 py-3 rounded-2xl shadow-lg hover:scale-105 transition-transform"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-20"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg py-6 px-4 hover:scale-105 transition-transform">
              <h3 className="text-3xl md:text-4xl font-bold text-orange-600">{stat.number}</h3>
              <p className="text-gray-600 mt-2 font-medium">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Core Values Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center text-orange-600 mb-12">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-3xl shadow-xl p-8 text-center border-t-4 border-orange-400"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-orange-600 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-lg">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team / Vision Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center text-orange-600 mb-10">
            Our Vision
          </h2>
          <p className="text-center text-gray-700 text-lg max-w-3xl mx-auto leading-relaxed">
            To redefine convenience and quality in frozen foods by delivering freshness straight to your kitchen, while supporting sustainable practices and empowering local communities.
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default About;
