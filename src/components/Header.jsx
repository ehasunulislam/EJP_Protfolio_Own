import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import "../CSS/Header.css";

const Heading = () => {
  const roles = [
    "MERN Stack Developer",
    "Full Stack Developer",
    "JavaScript Developer",
    "React.js Developer",
    "Next.js Developer",
  ];

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed] = useState(280);

  useEffect(() => {
  const fullText = roles[index];

  const handleTyping = () => {
    if (!isDeleting) {
      setText(fullText.substring(0, text.length + 1));
      if (text === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      }
    } else {
      setText(fullText.substring(0, text.length - 1));
      if (text === "") {
        setIsDeleting(false);
        setIndex(prev => (prev + 1) % roles.length);
      }
    }
  };

  const timer = setTimeout(handleTyping, speed);

  return () => clearTimeout(timer);
}, [text, isDeleting]);


  return (
    <div className="flex flex-col-reverse md:flex-row justify-between items-center text-white mt-10 navbar px-4 md:px-12 lg:px-24 py-10">
      {/* Left-side */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left mt-6 md:mt-0">
        <div className="content-sec flex items-center lg:items-start flex-col">
          <h1 className="text-3xl sm:text-4xl md:text-4xl font-semibold font-3">
            Hi, I am Ehasun UL Islam
          </h1>

          <div className="animation-sec">
            <p className="text-xl sm:text-2xl mt-2 font-semibold font-2">
              {text}
              <span className="typing-cursor"> |</span>
            </p>
          </div>

          <p className="w-full max-w-xs md:max-w-sm mt-2 font-semibold font text-gray-400">
            I create stunning Website for your business, Highly experienced in
            web development and created new ideas.
          </p>
        </div>

        <div className="icon-sec mt-5 flex gap-4 text-2xl heading-icon-section justify-center md:justify-start">
          <Link
            to="https://www.linkedin.com/in/ehasun/"
            target="_blank"
            className="second-color"
          >
            <i className="fa-brands fa-linkedin-in"></i>
          </Link>

          <Link
            to="https://github.com/ehasunulislam"
            target="_blank"
            className="second-color"
          >
            <i className="fa-brands fa-github"></i>
          </Link>

          <Link
            to="https://www.youtube.com/@ehasunulislam"
            target="_blank"
            className="second-color"
          >
            <i className="fa-brands fa-youtube"></i>
          </Link>
        </div>

        <div className="button-section flex flex-col sm:flex-row gap-3 mt-5 items-center md:items-start">
          <Link
            to="/contact"
            className="cursor-pointer primary-button w-full sm:w-auto"
          >
            Contact me
            <i className="fa-solid fa-comments ps-2"></i>
          </Link>
          <a
            href={assets.my_cv}
            download
            className="cursor-pointer primary-button w-full sm:w-auto"
          >
            Download cv
            <i className="fa-solid fa-cloud-arrow-down ps-2"></i>
          </a>
        </div>
      </div>

      {/* Right-side (Image first on mobile) */}
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <div className="image-sec">
          <img
            src={assets.my_pic}
            alt="my pic"
            className="w-64 h-64 md:w-[350px] md:h-[350px] object-cover rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Heading;
