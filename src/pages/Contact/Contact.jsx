import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 flex flex-col items-center justify-center text-center p-8"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-5xl font-bold text-orange-600 mb-4">
        Get in Touch 📩
      </h1>
      <p className="text-gray-700 max-w-xl mb-8">
        Have questions about our frozen delights or want to collaborate?  
        We’d love to hear from you! Fill out the form below or reach us directly.
      </p>

      <form className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border border-orange-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border border-orange-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full p-3 border border-orange-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white font-semibold py-3 rounded-lg shadow-md hover:opacity-90 transition"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
}
