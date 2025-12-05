import Title from "./Title";
import { E_commerce } from "../assets/assets";
import CardDesignHover from "./CardDesignHover";

const ECommerce = () => {
  return (
    <div>
      <Title text1="E-Commerce" text2="E-Commerce" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 justify-items-center">
        {E_commerce.map((item) => (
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

export default ECommerce;
