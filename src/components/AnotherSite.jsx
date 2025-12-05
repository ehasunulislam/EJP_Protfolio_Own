import React, { useState } from "react";
import Title from "./Title";
import { api, business, educations, portfolio } from "../assets/assets";
import CardDesignHover from "./CardDesignHover";

const AnotherSIte = () => {
  const [activeTab, setActiveTab] = useState("business");

  const renderProjects = (data) =>
    data.map((item) => (
      <CardDesignHover
        key={item.id} 
        image={item.image} 
        heading={item.heading}
        Project={item.Project}
        processor={item.processor}
        link={item.link}
      />
    ));

  return (
    <div className="py-3 font">
      <Title text1={"Another Sides"} text2={"Another Sides"} />

      <div className="tabs-container">
        {/* Tab Buttons */}
        <div className="button-section flex flex-wrap gap-4 justify-center mb-6">
          {["business", "portfolio", "api", "education"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded cursor-pointer ${
                activeTab === tab
                  ? "bg-[#6a59d1] text-white nav-font font-bold"
                  : "text-gray-500 bg-[#1f2937]"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-3 px-4">
          {activeTab === "business" && renderProjects(business)}
          {activeTab === "portfolio" && renderProjects(portfolio)}
          {activeTab === "api" && renderProjects(api)}
          {activeTab === "education" && renderProjects(educations)}
        </div>
      </div>
    </div>
  );
};

export default AnotherSIte;
