import React from "react";
import LazyLoad from "react-lazy-load";
import { Link } from "react-router-dom";
import "./SingleChef.css";
import { HeartIcon } from '@heroicons/react/24/solid'

const SingleChef = ({ singleData }) => {
  const { id, name, img, experience, recipe, likes } = singleData;
  //console.log(singleData);
  return (
    <div className="card w-full bg-slate-900/50 border border-slate-800/80 hover:border-amber-500/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-350 hover:scale-[1.03] animate-fade-in-up animate-glow-hover my-6 lg:my-0">
      <LazyLoad height={262} threshold={0.95}>
        <figure className="relative overflow-hidden group">
          <img className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" src={img} alt="chef" />
          <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md border border-slate-800 text-xs px-3 py-1.5 rounded-full font-bold text-amber-400">
            {experience} Yrs Exp
          </div>
        </figure>
      </LazyLoad>
      <div className="card-body p-6 text-center">
        <h2 className="card_title text-xl font-bold text-slate-100 mb-2">{name}</h2>
        <div className="flex items-center justify-center gap-4 text-sm text-slate-300 my-3">
          <div className="px-2.5 py-1 bg-slate-800/80 rounded-md border border-slate-700/50">
            <span className="font-semibold text-amber-400">{recipe}</span> Recipes
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 bg-slate-800/80 rounded-md border border-slate-700/50">
            <HeartIcon className="h-4 w-4 text-rose-500 animate-pulse"/>
            <span className="font-semibold text-rose-400">{likes}</span> Likes
          </div>
        </div>
        <div className="mt-4">
          <Link to={`/recipePage/${id}`}>
            <button className="btn btn-outline btn-amber btn-sm text-amber-400 border-amber-500/50 hover:bg-amber-500 hover:border-amber-500 hover:text-slate-950 w-full transition-all duration-300">
              View Recipes
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SingleChef;
