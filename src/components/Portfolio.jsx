import React from "react";
import Title from "./Title";
import { Link } from "react-router-dom";
import { E_commerce, educations, restaurant, } from "../assets/assets";
import CardDesignHover from "./CardDesignHover";


const Portfolio = () => {

  return (
    <div
      className="mb-15 px-8 py-6 sm:py-10 sm:px-6 md:px-16 lg:px-24 xl:px-32 font"
      id="portfolio"
    >
      <Title text1={"Project"} text2={"Project"} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 px-4">       
       {
        E_commerce.slice(0, 1).map((item) => {
          return(
            <CardDesignHover 
              key={item.id} 
              image={item.image} 
              heading={item.heading}
              Project={item.Project}
              processor={item.processor}
              link={item.link}
            />
          )
        })
       }

       {
        educations.slice(0, 1).map((item) => {
          return(
            <CardDesignHover 
              key={item.id} 
              image={item.image} 
              heading={item.heading}
              Project={item.Project}
              processor={item.processor}
              link={item.link}
            />
          )
        })
       }

       {
         restaurant.slice(0, 1).map((item) => {
          return(
            <CardDesignHover 
              key={item.id} 
              image={item.image} 
              heading={item.heading}
              Project={item.Project}
              processor={item.processor}
              link={item.link}
            />
          )
         })
       }
      </div>

      <div className="flex justify-center mt-5">
        <Link to="/show-more-portfolio" className="show-more-btn">
          <span className="font text-[1rem]">Show more</span>
          <div className="liquid"></div>
        </Link>
      </div>
    </div>
  );
};

export default Portfolio;
