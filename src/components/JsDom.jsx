import React from "react";
import Title from "./Title";
import { JS_Dom } from "../assets/assets";
import CardDesignHover from "./CardDesignHover";

const JsDom = () => {
  return (
    <div className="my-15">
      <Title text1={"JavaScript"} text2={"DOM"} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-3 px-4">
        {JS_Dom.map((item) => {
          return (
            // <div key={item.id} className="rounded-lg overflow-hidden">
            //   <div className="relative group">
            //     <div className="image-section">
            //       <img
            //         src={item.image}
            //         alt={item.heading}
            //         className="w-full h-[350px] object-cover object-top"
            //       />
            //     </div>

            //     {/* Overlay section */}
            //     <div
            //       className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-40 text-white opacity-0 group-hover:opacity-100 translate-y-5 group-hover:translate-y-0 transition-all duration-500 p-4 nav-font"
            //       style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
            //     >
            //       <div>
            //         <h3 className="text-lg font-semibold text-amber-300">
            //           Project: {item.heading}
            //         </h3>
            //         <p className="font-semibold">{item.Project}</p>
            //         <p className="text-sm">
            //           <span className="font-semibold">procedure:</span>{" "}
            //           {item.procedure}
            //         </p>
            //       </div>

            //       <div className="text-right">
            //         <a
            //           href={item.link}
            //           target="_blank"
            //           rel="noopener noreferrer"
            //           className="inline-block px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white rounded"
            //         >
            //           Live
            //         </a>
            //       </div>
            //     </div>
            //   </div>
            // </div>
            <CardDesignHover
              key={item.id} 
              image={item.image} 
              heading={item.heading}
              Project={item.Project}
              processor={item.procedure}
              link={item.link}
            />
          );
        })}
      </div>
    </div>
  );
};

export default JsDom;
