import React from "react";
import Header from "../../pages/shared/Header/Header";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../../pages/shared/Footer/Footer";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './MainLayout.css';

const MainLayout = () => {
  const location = useLocation();
  const noHeaderFooter = location.pathname.includes('login') || location.pathname.includes('register');
  return (
    <div className="bg-base-100 min-h-screen text-slate-100">
      {noHeaderFooter || <Header />}
      <div className="animate-fade-in-up">
        <Outlet></Outlet>
      </div>
      {noHeaderFooter || <Footer />}
      <ToastContainer theme="dark" position="top-right" autoClose={3000} />
    </div>
  );
};

export default MainLayout;
