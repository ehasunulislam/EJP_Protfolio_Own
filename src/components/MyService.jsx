import React from "react";
import Title from "./Title";
import { services } from "../assets/assets";

const MyService = () => {
  return (
    <div
      id="services"
      className="mb-5 px-8 py-6 sm:py-10 sm:px-6 md:px-16 lg:px-24 xl:px-32"
    >
      <Title text1="My Services" text2="Services" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 nav-font">
        {services.map((item) => {
          return (
            <div
              key={item.id}
              className="card px-4 py-3 bg-[#1e293b] rounded shadow-lg w-full max-w-[400px] mx-auto"
            >
              <div className="card-header flex gap-3 items-center justify-between">
                <h3 className="text-[1rem] font-bold text-amber-50 ">
                  {item.heading}
                </h3>

                <img src={item.image} alt="" className="w-16 " />
              </div>

              <div className="card-content ps-3">
                <div className="hover-out">
                  <h3 className="pt-2 text-amber-200">{item.q2}</h3>

                  <div>
                    <p className="pt-2 text-[#d0d0d0] pb-2">{item.a2}</p>

                    <p className="pt-2 text-[#d0d0d0] pb-2">{item.a3}</p>

                    <p className="pt-2 text-[#d0d0d0] pb-2">{item.a4}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyService;
