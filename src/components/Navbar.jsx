import { UserButton } from "@clerk/clerk-react";
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isFixed, setIsFixed] = useState(false);

  // location for search input that's why it should show just "ShowMorePortfolio.jsx"
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`flex justify-between items-baseline nav-font transition-all duration-300 z-50 px-4 md:px-8 lg:px-24 py-4 ${
        isFixed
          ? "fixed top-0 left-0 w-full bg-[#0e1b31] shadow-lg"
          : "relative bg-transparent"
      }`}
    >
      <div className="left-side font">
        <Link to="/">
          <h3 className="text-white text-4xl font-semibold">
            Eha<span className="text-[#6a59d1]">sun</span>
          </h3>
        </Link>
      </div>

      <div className="right-side hidden md:block font">
        <ul className="text-white font-semibold text-[1.1rem] flex gap-5.5">
          <Link to="/">Home</Link>

          {location.pathname === "/" && (
            <div className="flex gap-5">
              <HashLink smooth to="/#about">
                About
              </HashLink>

              <HashLink smooth to="/#education">
                Skill
              </HashLink>

              <HashLink smooth to="/#services">
                Services
              </HashLink>
            </div>
          )}

          <HashLink smooth to="/#portfolio">
            Projects
          </HashLink>

          <Link to="/latest-project">Latest-Project</Link>

          {(location.pathname === "/show-more-portfolio" ||
            location.pathname === "/react-app") && (
            <div>
              <Link to="/react-app">React-app</Link>
            </div>
          )}

          <Link to="/contact">Contact</Link>

          <UserButton />
        </ul>
      </div>

      {/* Hamburger for mobile/tablet */}
      <button
        className="md:hidden text-white text-3xl cursor-pointer focus:outline-none"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <i class="fa-solid fa-house-chimney"></i>
      </button>

      {/* Offcanvas menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-[#0e1b31] z-50 transform ${
          open ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        } transition-transform duration-300 md:hidden`}
      >
        <div className="flex justify-between px-3 mt-8">
          <div className="logo-section">
            <Link
              to="/"
              onClick={() => {
                return setOpen(false);
              }}
            >
              <h3 className="text-white text-4xl font-semibold font">
                Eha<span className="text-[#6a59d1]">sun</span>
              </h3>
            </Link>
          </div>

          <button
            className="text-white text-3xl cursor-pointer"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <ul className="flex flex-col gap-5 mt-10 ml-5 text-white font-medium text-lg font">
          <Link to="/" onClick={() => setOpen(false)}>
            Home
          </Link>

          <HashLink smooth to="/#about" onClick={() => setOpen(false)}>
            About
          </HashLink>

          <Link to="/show-more-portfolio" onClick={() => setOpen(false)}>
            Projects
          </Link>

          <Link to="/latest-project" onClick={() => setOpen(false)}>
            Latest-project
          </Link>

          <Link to="/react-app" onClick={() => setOpen(false)}>
            react app
          </Link>

          <Link to="/contact" onClick={() => setOpen(false)}>
            Contact
          </Link>

          <UserButton />
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
