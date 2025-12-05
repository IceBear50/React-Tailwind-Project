import React from "react";
import { FaLayerGroup } from "react-icons/fa";
import { FaLightbulb } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import { FaClock } from "react-icons/fa6";



const Services = () => {
  return (
    <section className="flex gap-30 py-20 container mx-auto px-4 sm:px-6 lg:px-8">
      <div>
        {/* header */}
        <h2 className="text-3xl md:text-4xl font-bold mb-6 md:w-4/5">
          Future of support with new shape
        </h2>
        <p className="text-gray-600 text-lg mb-4 md:w-4/5">
          Discuss your goals, determine success metrics, identify problems
        </p>
        <div className="flex items-center gap-3">
          <div className="relative w-6 h-6">
            <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div>
            </div>
          </div>
          <span>UX design content strategy</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-6 h-6">
            <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div>
            </div>
          </div>
          <span>Quick Development</span>
        </div>

        {/* button */}

        <div>
          <button className="items-center-justify-center rounded-lg font-semibold text-white bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600 mt-5 w-30 h-12.5 ow-lg hover:shadow-xshadl hover:from-blue-500 hover:via-purple-600 hover:to-pink-400 hover:scale-105 active:scale-95 transition-all duration-300">
            Get Started
          </button>
        </div>
      </div>
      {/* services */}
      <div className="flex flex-col space-y-15">
        <div className="flex space-x-15">
            <div className="items-center-justify-center rounded-3xl font-semibold bg-white shadow-xl p-4 hover:scale-105  active:scale-95 transition-all duration-300">
                <FaLayerGroup className="text-indigo-600 text-2xl "/>
                <p className="font-bold text-2xl mb-3 mt-2">Web Design</p>
                <h3>One for all and all for one,
                    <br/>
                    Muskehounds are always ready
                </h3>
                <p className="text-purple-500 font-bold mt-5">LEARN MORE</p>
            </div>

            <div className="items-center-justify-center rounded-3xl font-semibold bg-white shadow-xl p-4 hover:scale-105  active:scale-95 transition-all duration-300">
                <FaLightbulb className="text-indigo-600 text-2xl "/>
                <p className="font-bold text-2xl mb-3 mt-2">Ad-Creatives</p>
                <h3>One for all and all for one,
                    <br/>
                    Muskehounds are always ready
                </h3>
                <p className="text-purple-500 font-bold mt-5">LEARN MORE</p>
            </div>
        </div>
        <div className="flex space-x-15">
            <div className="items-center-justify-center rounded-3xl font-semibold bg-white shadow-xl p-4 hover:scale-105  active:scale-95 transition-all duration-300">
                <IoMdSettings className="text-indigo-600 text-2xl "/>
                <p className="font-bold text-2xl mb-3 mt-2">Automation</p>
                <h3>One for all and all for one,
                    <br/>
                    Muskehounds are always ready
                </h3>
                <p className="text-purple-500 font-bold mt-5">LEARN MORE</p>
            </div>

            <div className="items-center-justify-center rounded-3xl font-semibold bg-white shadow-xl p-4 hover:scale-105  active:scale-95 transition-all duration-300">
                <FaClock className="text-indigo-600 text-2xl "/>
                <p className="font-bold text-2xl mb-3 mt-2">Infographics</p>
                <h3>One for all and all for one,
                    <br/>
                    Muskehounds are always ready
                </h3>
                <p className="text-purple-500 font-bold mt-5">LEARN MORE</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
