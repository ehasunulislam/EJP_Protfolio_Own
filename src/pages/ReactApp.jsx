import React, { useEffect, useState } from "react";
import React_RealState from "../components/React_RealState";
import React_ECommerce from "../components/React_ECommerce";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReactPropsHandling from "../components/ReactPropsHandling";
import ReactRouters from "../components/ReactApps/ReactRouters";
import Title from "../components/Title";

const ReactApp = () => {
  const [activeTab, setActiveTab] = useState("e_commerce");

  // when someone visit page first time go to top
  useEffect(() => {
		window.scrollTo(0, 0)
	}, [])

  return (
    <div>
      <Navbar />
      <div>
        <Title text1={"Category of"} text2={"React"} />
      </div>
      <div className="px-8 sm:py-10 sm:px-6 md:px-16 lg:px-24 xl:px-32">
        <div className="flex flex-col md:flex-row justify-center gap-2.5 font">
          {/* Mobile Dropdown */}
          <section className="md:hidden mb-4 flex gap-3 items-center justify-between">
            <h4 className="text-[0.9rem] text-amber-100">Select any section</h4>

            <select
              className="w-[140px] border border-[#272f3f] bg-[#0f172a] py-2 px-3 rounded text-white"
              onChange={(e) => setActiveTab(e.target.value)}
              value={activeTab}
            >
              <option value="e_commerce">E-commerce</option>
              <option value="real-state">RealState</option>
              <option value="ReactPropsHandling">React Props</option>
              <option value="ReactRouting">React Routing</option>
            </select>
          </section>

          {/* Sidebar for tablet/laptop/desktop */}
          <div className="hidden md:block side-bar w-full max-w-[200px] md:h-[83vh] border border-[#1e293d] rounded-[5px] py-3">
            <ul>
              <li
                className={`cursor-pointer text-white mb-3 ps-2 ${
                  activeTab === "e_commerce"
                    ? "font-bold py-2 px-2 bg-[#1e293b] rounded-[5px]"
                    : ""
                }`}
                onClick={() => setActiveTab("e_commerce")}
              >
                <i className="fa-solid fa-cart-shopping pe-2"></i>
                E-Commerce
              </li>

              <li
                className={`cursor-pointer text-white mb-3 ps-2 ${
                  activeTab === "real-state"
                    ? "font-bold py-2 px-2 bg-[#1e293b] rounded-[5px]"
                    : ""
                }`}
                onClick={() => setActiveTab("real-state")}
              >
                <i className="fa-solid fa-house pe-2"></i>
                RealState
              </li>

              <li
                className={`cursor-pointer text-white mb-3 ps-2 ${
                  activeTab === "ReactPropsHandling"
                    ? "font-bold py-2 px-2 bg-[#1e293b] rounded-[5px]"
                    : ""
                }`}
                onClick={() => setActiveTab("ReactPropsHandling")}
              >
                <i class="fa-brands fa-react pe-2"></i>
                 Props Handling
              </li>

              <li
                className={`cursor-pointer text-white mb-3 ps-2 ${
                  activeTab === "ReactRouting"
                    ? "font-bold py-2 px-2 bg-[#1e293b] rounded-[5px]"
                    : ""
                }`}
                onClick={() => setActiveTab("ReactRouting")}
              >
                <i class="fa-solid fa-route"></i>
                 <span className="ps-2">React Routing</span>
              </li>
            </ul>
          </div>

          {/* Main content area */}
          <div className="main-bar flex-1 overflow-x-auto">
            {activeTab === "e_commerce" && <React_ECommerce />}
            {activeTab === "real-state" && <React_RealState />}
            {activeTab === "ReactPropsHandling" && <ReactPropsHandling />}
            {activeTab === "ReactRouting" && <ReactRouters />}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ReactApp;
