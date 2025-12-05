import React from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const Footer = () => {
  return (
    <div className="bg-[#6a59d1]">
      <div className="px-4 md:px-8 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 nav-font text-white items-start">
          {/* Left */}
          <div className="item-1 flex flex-col items-center md:items-start text-center md:text-left font-2">
            <h2 className="text-4xl md:text-5xl second-font font-[600] bg-gradient-to-b from-white to-white-400 text-transparent bg-clip-text">
              Ehasun
            </h2>
            <p className="pt-4 text-base md:text-lg">Frontend Developer</p>
            <HashLink
              className="font-semibold pt-5 inline-block text-base md:text-lg"
              smooth
              to="/#about"
            >
              About me
            </HashLink>
          </div>

          {/* Middle */}
          <div className="item-2 flex flex-col items-center font">
            <h2 className="font-bold text-lg md:text-xl mb-2">More</h2>
            <div className="links-container flex flex-wrap justify-center gap-3">
              <HashLink
                className="font-semibold pt-3 inline-block text-base md:text-lg"
                smooth
                to="/#education"
              >
                Skills
              </HashLink>

              <HashLink
                className="font-semibold pt-3 inline-block text-base md:text-lg"
                smooth
                to="/#services"
              >
                Services
              </HashLink>

              <Link
                className="font-semibold pt-3 inline-block text-base md:text-lg"
                smooth
                to="/show-more-portfolio"
              >
                Portfolio
              </Link>

              <HashLink
                className="font-semibold pt-3 inline-block text-base md:text-lg"
                smooth
                to="/contact"
              >
                Contact
              </HashLink>
            </div>
          </div>

          {/* Right */}
          <div className="item-3 flex flex-col items-center font">
            <h2 className="font-bold text-lg md:text-xl text-center mb-2">
              Follow
            </h2>
            <div className="link-container flex gap-5 text-[1.4rem] pt-2">
              <a
                href="https://www.facebook.com/share/16vwP8m9jr/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a
                href="https://linkedin.com/in/ehasun-ul-islam-orko-857831315"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-linkedin"></i>
              </a>
              <a
                href="https://www.youtube.com/@ehasunulislam"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="copyright-sec nav-font font-semibold text-white py-5 flex justify-center mx-auto text-center text-sm md:text-base">
          <i className="fa-regular fa-copyright fa-bounce"></i>
          <span className="ps-1">2024 by Ehasun. All rights reserved</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
