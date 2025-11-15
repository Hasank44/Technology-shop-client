import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/image/logo.svg";
import {
  FaFacebook,
  FaTwitterSquare,
  FaInstagramSquare
} from "react-icons/fa";
import axios from "axios";
import { useMessage } from "@/context/MessageProvider";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/userSlice";

const Footer = () => {
  const message = useMessage();
  const disPatch = useDispatch();
  const services = [
    { _id: 1, title: "Contact Us", link: "/support" },
    { _id: 2, title: "Shipping & Returns", link: "/returns" },
    { _id: 3, title: "FAQs", link: "faqs" },
    { _id: 4, title: "Order Tracking", link: "/orders" },
    { _id: 5, title: "Products", link: "/products" },
  ];

  const api_url = import.meta.env.VITE_API_URL;
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value
    try {
      const response = await axios.post(`${api_url}/v1/newsletter/subscribe`, { email });
      message.success(response.data.message);
      e.target.reset();
    } catch (error) {
      if (error.response?.data?.message === "Authorization header missing or invalid") {
          disPatch(setUser(null));
      };
    };
  };
  return (
    <footer className="w-full bg-neutral-900 text-gray-300">
      <div className="container mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
        <div>
          <img src={logo} alt="Technology Shop Logo" className="w-28 h-20" />
          <p className="text-gray-400 mb-5 leading-relaxed">
            Powering your world with innovation — Technology Shop brings you
            the latest and greatest in tech.
          </p>
          <address className="not-italic space-y-1 text-sm">
            <p>Sharsha, Jessore, Bangladesh</p>
            <p>Email: <a href="mailto:mdhasan.sjb@gmail.com" className="hover:text-white">mdhasan.sjb@gmail.com</a></p>
            <p>Phone: <a href="tel:+8801814842764" className="hover:text-white">+880 1814-842764</a></p>
          </address>
        </div>

        <div className="flex justify-between sm:justify-start sm:gap-16">
          <div>
            <h1 className="text-lg font-semibold text-white mb-3">Customer Service</h1>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service._id}>
                  <Link
                    to={service.link}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h1 className="text-lg font-semibold text-white mb-3">Follow Us</h1>
            <div className="flex items-center gap-3 text-2xl">
              <a href="#" className="hover:text-blue-500 transition-colors"><FaFacebook /></a>
              <a href="#" className="hover:text-sky-400 transition-colors"><FaTwitterSquare /></a>
              <a href="#" className="hover:text-pink-500 transition-colors"><FaInstagramSquare /></a>
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-lg font-semibold text-white mb-3">Newsletter</h1>
          <p className="text-sm text-gray-400 mb-4">
            Subscribe to our newsletter for exclusive offers, free shipping,
            giveaways & more!
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex items-center">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-md bg-neutral-800 border border-neutral-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-neutral-700 py-4 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} <span className="text-blue-400 font-semibold">Technology Shop</span> — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
