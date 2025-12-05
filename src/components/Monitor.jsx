import React from "react";
import monitorCardImg from "../assets/monitor-card.webp";
import { FaArrowRight } from "react-icons/fa";

const Monitor = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">
        
        {/* left section */}
        <div className="md:w-1/2 w-full">
          <p className="text-blue-500 font-semibold">MONITOR</p>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
            Introducing best mobile carousels
          </h2>

          <p className="text-gray-600 mb-6">
            Before the ship is really back. Round, round, all around the world.
            Round, all around the world. Round, all around the world. Round,
            all around the world.
          </p>

          <a
            className="font-semibold text-blue-500 flex items-center gap-2 hover:gap-4 transition-all"
            href="#"
          >
            Learn more about monitoring
            <FaArrowRight className="size-6" />
          </a>
        </div>
        {/* right section */}
        <div className="md:w-1/2 w-full">
          <img
            src={monitorCardImg}
            alt="monitor image"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Monitor;
