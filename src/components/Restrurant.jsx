import React from "react";
import Title from "./Title";
import { restaurant } from "../assets/assets";
import CardDesignHover from "./CardDesignHover";

const Restrurant = () => {
  return (
    <div>
      <Title text1={"Restaurant"} text2={"Restaurant"} />

      <div className="restaurant-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-3 px-4">
        {restaurant.map((item) => {
          return (
           <CardDesignHover
              key={item.id} 
              image={item.image} 
              heading={item.heading}
              Project={item.Project}
              processor={item.processor}
              link={item.link}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Restrurant;
