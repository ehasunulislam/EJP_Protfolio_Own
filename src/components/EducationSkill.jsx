import React from "react";
import Title from "./Title";
import { courses, education, skill } from "../assets/assets";

const EducationSkill = () => {
  return (
    <div
      className="Education px-8 py-6 sm:py-10 sm:px-6 md:px-16 lg:px-24 xl:px-32"
      id="education"
    >
      <Title text1="Education & Skill" text2="Education & Skill" />

      <div className="Education-heading text-white nav-font">
        <h2 className="text-3xl font-bold font">Education & Skills</h2>
        <p className="text-[1rem] font-semibold mt-2 font">
          For more than 2 years our experts have been accomplishing enough with
          modern <br /> web Development, new generation web programming
          language.
        </p>
      </div>

      <div className="es-content mt-5.5 text-white">
        <div className="edu-sec">
          <h2 className="text-[1.1rem] font-semibold text-white bg-[#6a59d1] inline-block px-3 py-1 rounded mb-6 nav-font">
            Education
          </h2>

          <div className="space-y-6 mb-2 font">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="border-b-3 border-b-[#6a59d1] bg-[#0a1d29] rounded-[10px] py-2 px-3 nav-font shadow-2xl"
              >
                <p className="text-[1.1rem] font-bold">{edu.year}</p>
                <p className="text-[0.8rem] font-bold pt-1 text-[#a8a8a8]">
                  {edu.heading}
                </p>

                <ul className="text-[0.8rem] font-semibold">
                  <li>{edu.place1}</li>
                  {/* <li>{edu.place2}</li> */}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="skill-sec font">
          <h2 className="text-[1.1rem] font-semibold text-white bg-[#6a59d1] inline-block px-3 py-1 rounded mb-6 nav-font">
            Skills
          </h2>

          <div className="space-y-6 mb-2 nav-font">
            {skill.map((item) => (
              <div
                key={item.id}
                className="border-b-3 border-b-[#6a59d1] bg-[#0a1d29] rounded-[10px] py-2 px-2 nav-font shadow-2xl"
              >
                <div className="text-center font-bold pb-2 text-[#a8a8a8] text-[0.9rem]">
                  <p>{item.heading}</p>
                </div>

                <div className="text-center font-semibold">
                  <ul className="flex justify-center items-center gap-3">
                    {item.items.map((logo, i) => (
                      <li key={i}>
                        <img src={logo} alt="" className="w-10" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="addSkill-sec text-[0.9rem] font-semibold font">
          <h2 className="text-[1.1rem] font-semibold text-white bg-[#6a59d1] inline-block px-3 py-1 rounded mb-6 nav-font">
            Additional Skills
          </h2>

          <ul className="border-b-3 border-b-[#6a59d1] bg-[#0a1d29] rounded-[10px] py-3 px-3 nav-font shadow-2xl">
            <li>
              <p className="pb-3">1. PSD to HTML Convert</p>
              <p className="pb-3">2. Customization any website</p>
              <p className="pb-3">3. Proper responsive website</p>
              <p className="pb-3">4. Any website looking like Professional</p>
              <p className="pb-3">5. Unlimited Revision</p>
              <p className="pb-3">6. Template Design</p>
              <p className="pb-3">7. Speed Optimization</p>
              <p className="pb-3">8. Clone</p>
              <p className="pb-3">9. Upload website in hosting</p>
            </li>
          </ul>
        </div>

        <div className="creative-sec font">
          <h2 className="text-[1.1rem] font-semibold text-white bg-[#6a59d1] inline-block px-3 py-1 rounded mb-6 nav-font">
            Courses
          </h2>

          <div className="space-y-6 mb-2 nav-font">
            {courses.map((item) => (
              <div
                key={item.id}
                className="border-b-3 border-b-[#6a59d1] bg-[#0a1d29] rounded-[10px] py-3 px-3 nav-font shadow-2xl font-semibold"
              >
                <p className="text-white">{item.year}</p>
                <p className="text-[#a8a8a8] text-[0.9rem]">{item.heading}</p>
                <p className="text-[0.9rem]">{item.place1}</p>
                <p className="text-[0.9rem]">{item.place2}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationSkill;
