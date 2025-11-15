import React from 'react';
import { FaPeopleCarry } from "react-icons/fa";
import { MdOutlineSecurity } from "react-icons/md";
import { BiSupport } from "react-icons/bi";

const Hero = () => {
  const heroS = [
    { _id: 1, icon: <FaPeopleCarry />, title: 'Free Shipping', description: 'On orders over $50' },
    { _id: 2, icon: <MdOutlineSecurity />, title: 'Secure Payment', description: '100% secure transactions' },
    { _id: 3, icon: <BiSupport />, title: '24/7 Support', description: 'Always here to help' },
  ];

  return (
    <div className="w-full py-8">
      <ul className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-5">
        {heroS.map((hero) => (
          <li
            key={hero._id}
            className="flex items-center gap-4 bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <span className="text-5xl text-emerald-500">{hero.icon}</span>
            <span className="text-left">
              <h1 className="text-lg font-bold text-gray-800">{hero.title}</h1>
              <p className="text-gray-500 text-sm">{hero.description}</p>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Hero;
