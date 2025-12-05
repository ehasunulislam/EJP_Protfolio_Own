import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ECommerce from "../components/E_commerce";
import UpperButton from "../components/UpperButton";
import SocialMedia from "../components/SocialMedia";
import Restrurant from "../components/Restrurant";
import AnotherSite from "../components/AnotherSite";
import JsDom from "../components/JsDom";

const ShowMorePortfolio = () => {

  useEffect(() => {
    window.scrollTo(0, 0)
	}, [])

  return (
    <div>
      <Navbar />
      <div className="px-8 py-6 sm:py-10 sm:px-6 md:px-16 lg:px-24 xl:px-32">
        <UpperButton />
        <ECommerce />
        <SocialMedia />
        <JsDom />
        <Restrurant />
        <AnotherSite />
      </div>
      <Footer />
    </div>
  );
};

export default ShowMorePortfolio;
