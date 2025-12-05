import { useState } from "react";
import { Link } from "react-router-dom";

const ProjectCard = ({ image, heading, processor, Project, link }) => {
  const [show, setShow] = useState(false);

  return (
    <div
      className="project-card card bg-base-100 w-full  shadow-sm group relative overflow-hidden"
      onClick={() => setShow(!show)} // 👉 Mobile tap toggle
    >
      {/* Image */}
      <figure className="h-[200px] sm:h-[260px] md:h-[360px] overflow-hidden">
        <img
          src={image}
          alt={heading}
          className="w-full h-full object-cover object-top"
        />
      </figure>

      {/* Overlay Content */}
      <div
        className={`card-body absolute inset-0 
                bg-black/60 text-white
                transition-all duration-500 ease-in-out
                ${
                  show
                    ? "opacity-100 translate-y-0" // Mobile tap state
                    : "opacity-0 translate-y-5"
                }
                group-hover:opacity-100 group-hover:translate-y-0
            `}
      >
        <h2 className="card-title text-base sm:text-lg md:text-[1rem]">
          Project name: <span className="text-amber-500">{heading}</span>
        </h2>
        <p className="text-xs sm:text-sm md:text-base font-light">
          procedure with: {processor}
        </p>

        <div className="card-actions flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="project-paragraph text-xs sm:text-sm md:text-base font-normal">
            {Project}
          </p>

          <a href={link} className="live-link" target="_blank">
            <span className="font text-[0.9rem] sm:text-[1rem]">Live</span>
            <div className="liquid"></div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
