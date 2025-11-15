import React from "react";
import BannerSlider from "../BannerSlider/BannerSlider";
import Hero from "./Hero";

const Home = () => {

  return (
    <div className="h-screen bg-gray-100">
      <BannerSlider />
      <Hero />
    </div>
  );
};

export default Home;
