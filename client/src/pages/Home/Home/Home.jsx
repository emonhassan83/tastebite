import React, { useEffect, useState } from "react";
import img from '../../../images/banner-cake.jpg'
import './Home.css'
import { Link } from "react-router-dom";
import Category from "../Category/Category";
import SectionOne from "../SectionOne/SectionOne";
import SectionTwo from "../SectionTwo/SectionTwo";
import NewsLatterSection from "../NewsLatterSection/NewsLatterSection";

const Home = () => {
  return (
    <div className="mx-4 sm:mx-20 lg:mx-40 my-4 sm:my-10 bg-transparent">
      <div className="lg:flex items-center overflow-hidden rounded-lg border border-slate-800/80 bg-slate-900/40 shadow-2xl backdrop-blur-md">
        <div className="hero-img lg:w-1/2">
            <img className="w-full h-full object-cover" src={img} alt="Might Super Cheesecake" />
        </div>
        <div className="banner-text lg:w-1/2 p-6 sm:p-12 bg-gradient-to-br from-slate-900/90 to-slate-950/90 flex flex-col justify-center animate-float">
            <h1 className="banner-title text-3xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 text-center sm:text-start leading-tight">Might Super Cheesecake</h1>
            <h5 className="text-base sm:text-lg my-3 sm:my-6 text-slate-300 text-center sm:text-start leading-relaxed">
                Look no further for a creamy and<br />
                ultra smooth classic cheesecake<br />
                recipe! No one can deny its simple<br />
                decadence.
            </h5>
        </div>
      </div>
      <Category></Category>
      <SectionOne></SectionOne>
      <SectionTwo></SectionTwo>
      <NewsLatterSection></NewsLatterSection>
    </div>
  );
};

export default Home;