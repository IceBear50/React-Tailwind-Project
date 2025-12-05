import React from "react";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex gap-15">
          {/* brand column */}
          <div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1 cursor-pointer">
                <div className="w-4 h-4 bg-blue-600 rounded-full opacity-75 hover:opacity-100 transition-opacity"></div>
                <div className="w-4 h-4 bg-red-500 -ml-2 rounded-full opacity-100 hover:opacity-75 transition-opacity"></div>
              </div>

              <h1 className="font-semibold text-lg ">The Next Design</h1>
            </div>

            <div className="py-5">
              The copy warned the Little Blind Text, that where it came from
              <br />
              it would have been rewritten a thousand times.
            </div>
            <div className="flex gap-5 ">
              <div className="flex rounded-full bg-gray-400 w-10 h-10 items-center justify-center">
                <FaFacebookF />
              </div>
              <div className="flex rounded-full bg-gray-400 w-10 h-10 items-center justify-center">
                <FaXTwitter />
              </div>
              <div className="flex rounded-full bg-gray-400 w-10 h-10 items-center justify-center">
                <FaLinkedinIn />
              </div>
            </div>
          </div>

          {/*Company*/}
          <div>
            <header className="font-bold text-xl pb-5">Company</header>

            <div className="flex flex-col gap-2">
                <h3>About</h3>
                <h3>Terms of Use</h3>
                <h3>Privacy Policy</h3>
                <h3>How it Works</h3>
                <h3>Contact Us</h3>
            </div>
          </div>

          {/* GetHelp*/}
          <div>
            <header className="font-bold text-xl pb-5">GetHelp</header>

            <div className="flex flex-col gap-2">

                <h3>SupportCenter</h3>
                <h3>24h Service</h3>
                <h3>Quick Chat</h3>
                
            </div>
          </div>

          {/*Support*/}
          <div >
            <header className="font-bold text-xl pb-5">Support</header>

            <div className="flex flex-col gap-2">
                <h3>FAQ</h3>
                <h3>Policy</h3>
                <h3>Business</h3>
            </div>
          </div>

          {/*Contact*/}
          <div>
            <header className="font-bold text-xl pb-5">Company</header>

            <div className="flex flex-col gap-2">

                <h3>Whatsapp</h3>
                <h3>Support 24h</h3>
                
            </div>
          </div>

          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
