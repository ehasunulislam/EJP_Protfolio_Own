import React, { useState, useEffect } from "react";

const UpperButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div
        className="bg-[#6a59d1] rounded-3xl w-[40px] h-[40px] flex justify-center items-center cursor-pointer shadow-lg"
        onClick={handleClick}
        title="Go to top"
      >
        <i className="fa-solid fa-angle-up text-white"></i>
      </div>
    </div>
  );
};

export default UpperButton;
