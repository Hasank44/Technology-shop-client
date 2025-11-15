import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const Support = () => {
  return (
    <div className="h-auto bg-gray-200 flex flex-col items-center justify-center py-5 sm:px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full bg-white shadow-2xl rounded-2xl px-2 py-2 md:px-4 md:py-3"
      >
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Need Help? <span className="text-blue-600">Contact Support</span>
        </h1>
        <p className="text-center text-gray-500 mb-5">
          We’re always here to help you with orders, payments, or product issues.  
          Fill out the form below or reach us directly.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 focus:border-blue-500 rounded-lg px-4 py-2 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 focus:border-blue-500 rounded-lg px-4 py-2 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input
                type="text"
                placeholder="Order issue, refund, etc."
                className="w-full border border-gray-300 focus:border-blue-500 rounded-lg px-4 py-2 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message here..."
                className="w-full border border-gray-300 focus:border-blue-500 rounded-lg px-4 py-2 outline-none transition"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg py-2 transition"
            >
              Send Message
            </motion.button>
          </motion.form>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col justify-center space-y-5"
          >
            <div className="flex items-center gap-3">
              <Mail className="text-blue-600" />
              <p className="text-gray-700">support@technologyshop.com</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-blue-600" />
              <p className="text-gray-700">+880 1814842764</p>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-blue-600" />
              <p className="text-gray-700">Khulna, Bangladesh</p>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-800 mb-3">Follow us</h3>
              <div className="flex gap-4">
                <a href="#" className="text-gray-600 hover:text-blue-600 transition">
                  <Facebook />
                </a>
                <a href="#" className="text-gray-600 hover:text-pink-500 transition">
                  <Instagram />
                </a>
                <a href="#" className="text-gray-600 hover:text-sky-500 transition">
                  <Twitter />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Support;
