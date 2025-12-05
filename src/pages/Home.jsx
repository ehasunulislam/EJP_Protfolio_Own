import React from "react";
import Navbar from "../components/Navbar";
import Heading from "../components/Header";
import About from "../components/About";
import Certificate from "../components/Certificate";
import EducationSkill from "../components/EducationSkill";
import UpperButton from "../components/UpperButton";
import Footer from "../components/Footer";
import MyService from "../components/MyService";
import GetInTouch from "../components/GetInTouch";
import Portfolio from "../components/Portfolio";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Heading />
      <UpperButton />
      <About />
      <Certificate />
      <EducationSkill />
      <Portfolio />
      <MyService />
      <GetInTouch />
      <Footer />
    </div>
  );
};

export default Home;
