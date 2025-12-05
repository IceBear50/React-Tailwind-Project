import React from "react";
import heroImage from "../assets/hero-image.png"

const Hero = () => {
  return (
    <div className= "min-h-screen bg-blue-100" section id ="home">
      <section id="#home" className="container mx-auto flex-col md:flex-row justify-between pt-44 pb-6 px-4 sm:px-6 lg:px-8 flex">
        {/* left col*/}
        <div className="w-full md:w-1/2 space-y-8">
          {/*star badge */}
          <div className="bg-white flex items-center gap-2 w-fit px-4 py-2 rounded-full hover:bg-blue-100 transition-colors cursor-pointer group">
            <span className="text-3xl group-hover:scale-110 transition-transform">
              🌟
            </span>
            <span className="text-md font-semibold ">Jump Start Your Growth</span>
          </div>
          <h1 className="font-semibold uppercase text-5xl md:text-6xl lg:text-7xl leading-tight">
            We boost the growth for{" "}
            <span className="relative inline-block text-7xl font-bold text-blue-700">
              Fortune 500
            </span>{" "}
            Companies⏰
          </h1>
          <h3 className="text-black font-bold pb-10 relative inline-block">
            Get the most accurate leads, Sales People Training and<br /> conversions,tools and more - all within the same one billing.
          </h3>
        </div>
        {/* right col*/}
        <div className="w-full md:w-1/2 space-y-8">
          <img src={heroImage} alt="hero-img" />
        </div>
      </section>
    </div>
  );
};

export default Hero;
