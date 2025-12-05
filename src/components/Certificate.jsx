import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
// import "swiper/css/pagination";

import Title from "./Title";
import { certificate } from "../assets/assets";
import { Link } from "react-router-dom";

const Certificate = () => {
  // Refs for navigation buttons
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div
      id="certificate"
      className="certificate px-8 py-6 sm:py-10 sm:px-6 md:px-16 lg:px-24 xl:px-32"
    >
      <Title text1="Certificate" text2="Certificate" />

      {/* Navigation buttons positioned top-right */}
      <div className="flex justify-end mb-12 px-3 relative z-10">
        <div className="flex gap-3 absolute right-0 top-0">
          <button
            ref={prevRef}
            className="bg-[#6a59d1] rounded-full h-[35px] w-[35px] flex items-center justify-center text-white cursor-pointer"
          >
            <i className="fa-solid fa-angle-left"></i>
          </button>

          <button
            ref={nextRef}
            className="bg-[#6a59d1] rounded-full h-[35px] w-[35px] flex items-center justify-center text-white cursor-pointer"
          >
            <i className="fa-solid fa-angle-right"></i>
          </button>
        </div>
      </div>

      {/* Swiper Slider */}
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        onInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
          swiper.navigation.init();
          swiper.navigation.update();
        }}
        pagination={{ clickable: true }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        className="mySwiper"
      >
        {certificate.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src={item.image}
                alt={item.description}
                className="w-full h-auto block"
              />
              <div className="absolute inset-0 bg-[rgba(0,0,0,0.6)] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <Link
                  to={item.link}
                  target="_blank"
                  className="text-white text-lg font-semibold px-4 py-2 rounded-md"
                >
                  Show Certificate
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Certificate;
