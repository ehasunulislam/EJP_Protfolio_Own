import React from "react";
import { Link } from "react-router-dom";

const GetInTouch = () => {
  return (
    <div className="flex justify-center items-center px-2 font">
      <div className="bg-[#0e2431] get-touch-section shadow-2xl rounded px-3 py-15 w-full max-w-[900px] mb-6">
        <div className="get-section nav-font text-white flex flex-col md:flex-row gap-6 md:gap-8 justify-center items-center">
          {/* Left */}
          <div className="left-section text-center md:text-left">
            <p className="text-[1.1rem] md:text-[1.3rem] font-light">
              Let's Talk
            </p>
            <p className="text-xl md:text-2xl font-semibold">About Your</p>
            <h2 className="text-3xl md:text-6xl second-font font-[700] bg-gradient-to-b from-gray to-gray-500 text-transparent bg-clip-text font-2">
              Next Project
            </h2>
          </div>

          {/* Right */}
          <div className="right-section mt-6 md:mt-0">
            <Link
              to="/contact"
              className="primary-button cursor-pointer button text-base font-semibold md:text-lg px-6 py-3 group relative overflow-hidden"
            >
              Get In Touch
              <i className="fa-regular fa-paper-plane ps-3 icon transition-all duration-500 group-hover:animate-planeFly"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
