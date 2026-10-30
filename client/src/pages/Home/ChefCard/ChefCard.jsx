import React from "react";
import { useLoaderData } from "react-router-dom";
import SingleChef from "../SingleChef/SingleChef";

const ChefCard = () => {
  const data = useLoaderData();
  const chefData = data?.chef;

  return (
    <div className="mx-4 sm:mx-20 lg:mx-40 my-10">
      <div className="md:grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {Array.isArray(chefData) &&
          chefData.map((singleData) => (
            <SingleChef
              key={singleData.id}
              singleData={singleData}
            ></SingleChef>
          ))}
      </div>
    </div>
  );
};

export default ChefCard;
