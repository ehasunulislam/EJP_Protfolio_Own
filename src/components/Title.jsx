import React from "react";

const Title = ({ text1, text2 }) => {
  return (
    <div className="flex flex-col items-center relative mt-10 sm:mt-14 mb-10">
      {/* Foreground main title with underline */}
      <h1 className="text-3xl md:text-5xl font-extrabold text-white relative z-0 pb-1 font-3">
        {text2}
      </h1>

      {/* Background large text */}
      <h1 className="text-4xl md:text-6xl font-bold text-white/10 absolute z-10 third-font top-[-20px] font-3">
        {text1}
      </h1>
    </div>
  );
};

export default Title;
