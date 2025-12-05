import Title from "./Title";
import { ReactReal_State } from "../assets/assets";
import CardDesignHover from "./CardDesignHover";

const React_RealState = () => {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 px-4">
        {ReactReal_State.map((item) => (
          <CardDesignHover
            key={item.id} 
            image={item.image} 
            heading={item.heading}
            Project={item.Project}
            processor={item.processor}
            link={item.link}
          />
        ))}
      </div>
    </div>
  );
};

export default React_RealState;
