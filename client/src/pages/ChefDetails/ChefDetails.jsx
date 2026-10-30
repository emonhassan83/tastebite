import React from "react";
import { useLoaderData } from "react-router-dom";
import RecipeList from "../RecipeList/RecipeList";
import { HeartIcon } from '@heroicons/react/24/solid'
import './ChefDetails.css'

const ChefDetails = () => {
  const data = useLoaderData();
  //console.log(data);
  const { id, name, img, about, likes, recipe, experience, recipeList = [] } = data || {};
  return (
    <div className="mx-4 sm:mx-20 lg:mx-40 my-10 animate-fade-in-up">
      <div className="card lg:card-side bg-slate-900/40 border border-slate-800/80 shadow-2xl backdrop-blur-md rounded-2xl overflow-hidden p-6 gap-8">
        <figure className="lg:w-1/2 rounded-xl overflow-hidden border border-slate-800 shadow-md">
          <img className="w-full h-96 object-cover" src={img} alt={name} />
        </figure>
        <div className="card-body lg:w-1/2 p-4 sm:p-6 flex flex-col justify-center">
          <h2 className="card-title text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 mb-6">{name}</h2>
          <p className="chef-bio text-base leading-relaxed mb-4">
            <span className="font-bold text-amber-400 block mb-1">Chef Bio:</span>
            <span className="text-slate-300">{about}</span>
          </p>
          <div className="grid grid-cols-2 gap-4 py-4 my-2 border-y border-slate-800/80">
            <p className="text-slate-300 text-sm">
              <span className="font-semibold text-slate-400 block">Experience</span> 
              <span className="text-lg font-bold text-amber-400">{experience} years</span>
            </p>
            <p className="text-slate-300 text-sm">
              <span className="font-semibold text-slate-400 block">Recipes</span> 
              <span className="text-lg font-bold text-amber-400">{recipe} Dishes</span>
            </p>
          </div>
          <div className="flex items-center gap-2 mt-2 bg-slate-800/50 self-start px-4 py-2 rounded-full border border-slate-700/50">
            <HeartIcon className="h-6 w-6 text-rose-500 animate-pulse"/>
            <span className="font-bold text-rose-400">{likes} Likes</span>
          </div>
        </div>
      </div>
      <h4 className="text-3xl font-extrabold text-center text-slate-100 mt-16 lg:mt-28 mb-8 recipe-title">
        ✨ {name} Most Popular Recipes
      </h4>
      <div className="lg:grid grid-cols-2 gap-8">
        {Array.isArray(recipeList) && recipeList.map((singleRecipe) => (
          <RecipeList key={singleRecipe.id} singleRecipe={singleRecipe} />
        ))}
      </div>
    </div>
  );
};

export default ChefDetails;
