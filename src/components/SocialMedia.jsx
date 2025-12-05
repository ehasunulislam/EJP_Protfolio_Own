import React from "react";
import Title from "./Title";
import { Social_media } from "../assets/assets";
import CardDesignHover from "./CardDesignHover";

const SocialMedia = () => {
  return (
    <div>
      <Title text1={"Social Media"} text2={"Social Media"} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-3 px-4">
        {Social_media.map((item) => {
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

export default SocialMedia;
