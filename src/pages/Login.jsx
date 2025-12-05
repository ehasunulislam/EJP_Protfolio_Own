import React from "react";
import { assets } from "../assets/assets";
import { SignUp } from "@clerk/clerk-react";

const Login = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-4 py-8 md:px-16 lg:px-32 gap-8">
      {/* left-side  */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2">
        <img
          src={assets.group_users}
          alt="group_users"
          className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28 object-contain"
        />
        <h4 className="login-heading font-semibold text-lg md:text-xl lg:text-2xl">
          More than 100+ people have in <br /> my portfolio
        </h4>
      </div>

      {/* Right-side */}
      <div className="w-full md:w-1/2 flex justify-center">
        <SignUp />
      </div>
    </div>
  );
};

export default Login;
