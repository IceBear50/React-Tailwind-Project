import React from "react";
import slack from "../assets/slack.png";
import amazon from "../assets/amazon.png";
import woocommerce from "../assets/woocommerce.png";
import meundies from "../assets/meundies.png";
import sitepoint from "../assets/sitepoint.png";

const Logo = () => {
  const logos = [slack, amazon, woocommerce, meundies, sitepoint];
  return (
    <div className="w-full container mx-auto py-8 flex sm:flex-row flex-col sm:items-center items-start overflow-hidden">
      <div
        className="w-[200px] shrink-0 text-gray-600 border-l-5 px-1 border-blue-500 bg-white z-10
            sm:text-base text-3xl font-semibold text-left "
      >
        Proud partner at <br />
        HubSpot & Segment
      </div>
      <div className="flex animate-marquee whitespace-nowrap">
        {logos.map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt="company logo"
            className="mx-12 h-8 w-36 object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all "
          />
        ))}
        {/* duplicate logos*/}
        {logos.map((logo, index) => (
          <img
            key={`duplicate-${index}`}
            src={logo}
            alt="company logo"
            className="mx-12 h-8 w-36 object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all "
          />
        ))}

      </div>
    </div>
  );
};

export default Logo;
