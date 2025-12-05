import React from "react";
import { HiArrowRight } from "react-icons/hi";
const NewsLetter = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-blue-600 rounded-2xl overflow-hidden">
        <div className="relative md:px-16 py-16 px-6 md:py-24">
          {/* gradient bg */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-700 clip-path-slant hidden md:block "></div>

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* left content */}
            <div className="text-white max-w-lg text-center lg:text-left">
              <h2 className="text-3xl lg:text-4xl font-semibold mb-4">
                Subscribe newsletter
              </h2>
              <p className="text-blue-100 text-base opacity-90">
                Best cooks and best delivery guys all at your service. Hot tasty
                food
              </p>
            </div>

            {/* right content */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white w-full sm:w-80 px-6 py-4 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button className="w-full sm:w-auto cursor-pointer bg-green-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-r-xl sm-rounded-l-none sm:rounded-r-lg flex items-center gap-2">
                <span>Discover</span>
                <HiArrowRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>
        {
            `.clip-path-slant{
            clip-path:polygon(15% 0%,100% 0%,100% 100%,0% 100%)
            }`
        }
      </style>

    </section>
  );
};

export default NewsLetter;
