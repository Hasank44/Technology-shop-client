import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ isOpen, setIsOpen, user, logout }) => {
  const location = useLocation();

  const id = user?._id ? user._id : 'user';

  const sideItems = [
    { id: 1, title: "Home", link: "/" },
    { id: 2, title: "All Products", link: "/products" },
    { id: 3, title: "Phones", link: "/products/phones" },
    { id: 4, title: "Pc & Laptops", link: "/products/pc-laptops" },
    { id: 5, title: "Monitor & TVs", link: "/products/monitor-tvs" },
    { id: 6, title: "Accessories", link: "/products/accessories" },
    { id: 7, title: "My Orders", link: "/user/orders" },
    { id: 8, title: "Returns", link: "/returns" },
    { id: 9, title: "Profile", link: `/user/profile/${id}` },
    { id: 10, title: "Settings", link: `/user/settings/${id}` },
    { id: 11, title: "Support", link: "/support" },
    { id: 12, title: "About Us", link: "/about" },
  ];

  const sidebarRef = useRef();

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, setIsOpen]);

  return (
    <div
      ref={sidebarRef}
      className={`w-55 h-screen bg-linear-to-b from-gray-400 to-gray-500 text-black px-2 py-3`}
    >
      <h2 className="text-center text-2xl font-bold mb-6 tracking-wide border-b border-gray-600 pb-2">
        📱{" "}
        <b className="text-xl font-bold bg-linear-to-tr from-amber-900 to-amber-600 bg-clip-text text-transparent">
          TECH
        </b>{" "}
        Shop
      </h2>

      <ul className="space-y-1.5">
        {sideItems.map((item) => {
          const isActive = location.pathname === item.link;
          return (
            <li key={item.id}>
              <Link
                onClick={() => setIsOpen(false)}
                to={item.link}
                className={`block px-4 py-1 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-gray-800 text-white shadow-md"
                    : "hover:bg-gray-700 hover:text-blue-300"
                }`}
              >
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-1">
        {user ? (
          <button
            onClick={logout}
            className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-all duration-300"
          >
            Logout
          </button>
        ) : (
          <Link to="/user/login">
            <button className="w-full cursor-pointer bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all duration-300">
              Login
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Sidebar;