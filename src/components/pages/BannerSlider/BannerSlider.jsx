import React, { useEffect, useState } from "react";
import phone1 from "../../../assets/image/realme-c25.webp";
import phone2 from "../../../assets/image/realme-c53.webp";
import phone3 from "../../../assets/image/realme-c75.webp";

const BannerSlider = () => {
  const banners = [
    {
      _id: 1,
      img: phone1,
      title: "Big Sale on Fashion",
      desc: "Up to 50% off on trending styles!",
    },
    {
      _id: 2,
      img: phone2,
      title: "Latest Electronics",
      desc: "Grab your gadgets with huge discounts.",
    },
    {
      _id: 3,
      img: phone3,
      title: "Home Essentials",
      desc: "Make your home cozy & smart.",
    },
  ];

  const [current, setCurrent] = useState(0);
  const length = banners.length;

  // Auto slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  return (
    <div className="relative w-full h-[50vh] sm:h-[70vh] overflow-hidden shadow-xl">
      {banners.map((banner, index) => (
        <div
          key={banner._id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className={`relative w-full h-full flex items-center justify-center bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500`}
          >
            <img
              src={banner.img}
              alt={banner.title}
              className="absolute inset-0 w-full h-auto object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative text-center text-white px-5 z-10 max-w-xl">
              <h2 className="text-1xl md:text-3xl font-extrabold drop-shadow-lg">
                {banner.title}
              </h2>
              <p className="mt-4 text-lg md:text-xl">{banner.desc}</p>
              <button className="mt-6 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute top-1/3 sm:top-1/2 left-4 -translate-y-1/2 text-white text-3xl bg-black/40 hover:bg-black/60 p-2 rounded-full"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/3 sm:top-1/2 right-4 -translate-y-1/2 text-white text-3xl bg-black/40 hover:bg-black/60 p-2 rounded-full"
      >
        ❯
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;
