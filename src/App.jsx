import React from "react";
import { Route, Routes } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import ReactApp from "./pages/ReactApp";
import ShowMorePortfolio from "./pages/ShowMorePortfolio";
import { ToastContainer } from "react-toastify";
import LatestProject from "./pages/LatestProject";
import LatestProductFrom from "./pages/From/LatestProductFrom";

const App = () => {
  const { user } = useUser();
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/latest-project" element={<LatestProject />} />
        <Route path="/react-app" element={<ReactApp />} />
        <Route path="/show-more-portfolio" element={<ShowMorePortfolio />} />
        <Route path="contact" element={!user ? <Login /> : <Contact />} />
      </Routes>
    </>
  );
};

export default App;
