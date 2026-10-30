import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import { AuthContext } from "../../../provider/AuthProvider";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then()
      .catch((error) => console.log(error));
  };

  return (
    <div className="py-5 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8">
      <div className="relative flex items-center justify-between">
        <Link
          to="/"
          aria-label="Tastebite"
          title="Tastebite"
          className="inline-flex items-center"
        >
          <span className="ml-2 text-2xl lg:text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500 nav-title hover:opacity-90 transition-opacity">
            Tastebite
          </span>
        </Link>
        <ul className="items-center hidden space-x-8 lg:flex">
          <li>
            <NavLink
              to="/"
              aria-label="Home"
              title="Home"
              className={({ isActive }) => (isActive ? "active" : "default")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/recipePage"
              aria-label="RecipePage"
              title="RecipePage"
              className={({ isActive }) => (isActive ? "active" : "default")}
            >
              RecipePage
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              aria-label="Blog"
              title="Blog"
              className={({ isActive }) => (isActive ? "active" : "default")}
            >
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              aria-label="About"
              title="About"
              className={({ isActive }) => (isActive ? "active" : "default")}
            >
              About Us
            </NavLink>
          </li>
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/userDetails">
                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                  <div className="w-10 rounded-full">
                    <img title={user?.displayName} src={user?.photoURL} />
                  </div>
                </label>
              </Link>
              <li>
                <Link>
                  <button onClick={handleLogOut} className="btn btn-ghost btn-sm text-slate-200 hover:text-amber-400 transition-colors duration-300">
                    Logout
                  </button>
                </Link>
              </li>
            </div>
          ) : (
            <li>
              <Link to="/login">
                <button className="btn btn-outline btn-amber btn-sm text-amber-400 border-amber-500/50 hover:bg-amber-500 hover:border-amber-500 hover:text-slate-900 transition-all duration-300">Login</button>
              </Link>
            </li>
          )}
        </ul>
        <div className="lg:hidden">
          <button
            aria-label="Open Menu"
            title="Open Menu"
            className="p-2 -mr-1 transition duration-200 rounded focus:outline-none focus:shadow-outline hover:bg-deep-purple-50 focus:bg-deep-purple-50"
            onClick={() => setIsMenuOpen(true)}
          >
            <svg className="w-5 text-gray-600" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M23,13H1c-0.6,0-1-0.4-1-1s0.4-1,1-1h22c0.6,0,1,0.4,1,1S23.6,13,23,13z"
              />
              <path
                fill="currentColor"
                d="M23,6H1C0.4,6,0,5.6,0,5s0.4-1,1-1h22c0.6,0,1,0.4,1,1S23.6,6,23,6z"
              />
              <path
                fill="currentColor"
                d="M23,20H1c-0.6,0-1-0.4-1-1s0.4-1,1-1h22c0.6,0,1,0.4,1,1S23.6,20,23,20z"
              />
            </svg>
          </button>
          {isMenuOpen && (
            <div className="absolute z-20 top-0 left-0 w-full animate-fade-in-up">
              <div className="p-5 bg-slate-900/95 border border-slate-800 backdrop-blur-lg rounded-xl shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <Link
                      to="/"
                      aria-label="Tastebite"
                      title="Tastebite"
                      className="inline-flex items-center"
                    >
                      <span className="ml-2 text-xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500 uppercase nav-title">
                        Tastebite
                      </span>
                    </Link>
                  </div>
                  <div>
                    <button
                      aria-label="Close Menu"
                      title="Close Menu"
                      className="p-2 -mt-2 -mr-2 transition duration-200 rounded hover:bg-slate-800 focus:bg-slate-800 focus:outline-none"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <svg className="w-5 text-slate-300" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M19.7,4.3c-0.4-0.4-1-0.4-1.4,0L12,10.6L5.7,4.3c-0.4-0.4-1-0.4-1.4,0s-0.4,1,0,1.4l6.3,6.3l-6.3,6.3 c-0.4,0.4-0.4,1,0,1.4C4.5,19.9,4.7,20,5,20s0.5-0.1,0.7-0.3l6.3-6.3l6.3,6.3c0.2,0.2,0.5,0.3,0.7,0.3s0.5-0.1,0.7-0.3 c0.4-0.4,0.4-1,0-1.4L13.4,12l6.3-6.3C20.1,5.3,20.1,4.7,19.7,4.3z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <nav>
                  <ul className="space-y-4">
                    <li>
                      <Link
                        to="/"
                        aria-label="Home"
                        title="Home"
                        className="font-medium tracking-wide text-slate-200 transition-colors duration-200 hover:text-amber-400"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/recipePage"
                        aria-label="RecipePage"
                        title="RecipePage"
                        className="font-medium tracking-wide text-slate-200 transition-colors duration-200 hover:text-amber-400"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        RecipePage
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/blog"
                        aria-label="Blog"
                        title="Blog"
                        className="font-medium tracking-wide text-slate-200 transition-colors duration-200 hover:text-amber-400"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Blog
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/about"
                        aria-label="About"
                        title="About"
                        className="font-medium tracking-wide text-slate-200 transition-colors duration-200 hover:text-amber-400"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        About Us
                      </Link>
                    </li>
                    {user ? (
                      <div className="flex items-start flex-col gap-2 pt-2 border-t border-slate-800 w-full">
                        <Link to="/userDetails" onClick={() => setIsMenuOpen(false)}>
                          <div className="flex items-center gap-2 py-1">
                            <div className="w-8 h-8 rounded-full overflow-hidden border border-amber-500/50">
                              <img title={user?.displayName} src={user?.photoURL} className="w-full h-full object-cover" />
                            </div>
                            <span className="text-slate-300 text-sm font-semibold">{user?.displayName}</span>
                          </div>
                        </Link>
                        <li>
                          <button
                            onClick={() => { handleLogOut(); setIsMenuOpen(false); }}
                            className="btn btn-ghost btn-sm -ml-3 text-slate-300 hover:text-amber-400"
                          >
                            Logout
                          </button>
                        </li>
                      </div>
                    ) : (
                      <li className="pt-2 border-t border-slate-800 w-full">
                        <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                          <button className="btn btn-outline btn-amber btn-sm w-full text-amber-400 border-amber-500/50 hover:bg-amber-500 hover:border-amber-500 hover:text-slate-900 transition-all duration-300">Login</button>
                        </Link>
                      </li>
                    )}
                  </ul>
                </nav>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
