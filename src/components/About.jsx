import React from "react";
import Title from "./Title";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div
      id="about"
      className="about px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 py-10"
    >
      <Title text1="About me" text2="About me" />

      <div className="about-content flex gap-8 text-white">
        <div className="left-side">
          <div className="image-sec">
            <img
              src={assets.certificate.mit}
              alt="about image"
              className="w-[500px] rounded-[10px]"
            />
          </div>
        </div>

        <div className="right-side flex flex-col justify-center">
          <h3 className="font text-3xl font-extrabold">I'm Ehasun</h3>

          <h2 className="font text-2xl font-semibold pt-2">
            A Lead <span className="text-[#6a59d1]">Web developer</span> based
            in <span className="text-[#6a59d1]">Bangladesh</span>
          </h2>

          <p className="w-full max-w-[600px] pt-2 pb-1 font-2 text-gray-400 text-[0.9rem]">
            I am a MERN Stack Developer specializing in building modern,
            scalable, and high-performance web applications. With expertise in
            MongoDB, Express.js, React, and Node.js, I create full-stack
            solutions that are fast, secure, and optimized for real-world use. I
            focus on clean architecture, API development, authentication
            systems.
          </p>

          <p className="w-full max-w-[600px] pt-2 borders pb-4 font-2 text-gray-400 text-[0.9rem]">
            Whether it's developing new features, fixing bugs, or improving
            performance, I approach every project with problem-solving,
            attention to detail, and a passion for writing maintainable code. My
            goal is to deliver reliable and scalable solutions that help
            businesses grow and users enjoy a seamless experience.
          </p>

          <div className="counter-sec nav-font flex gap-5 justify-center items-center mt-5">
            <div className="item-1 flex gap-2">
              <p className="text-4xl fourth-font font-3 number">
                2 <span className="font-light">+</span>
              </p>

              <p>
                <span className="text-[0.9rem] font-semibold font ">
                  Year of <br /> Experience
                </span>
              </p>
            </div>

            <div className="item-2 flex gap-2">
              <p className="text-4xl fourth-font font-3 number">
                26 <span className="font-light">+</span>
              </p>

              <p>
                <span className="text-[0.9rem] font-semibold font ">
                  Successful <br /> Projects
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
