import React, { useContext, useState } from 'react';
import { Link } from "react-router-dom";
import './Register.css'
import { AuthContext } from '../../provider/AuthProvider';
import { updateProfile, getAuth } from 'firebase/auth';
import app from '../../firebase/firebase.config';

const auth = getAuth(app);
const Register = () => {
    const [show, setShow] = useState(false);
    const [error, setError] = useState('');
    const {createUser} = useContext(AuthContext)

    const handleRegister = event => {
        event.preventDefault();

        const form = event.target;
        const name =  form.name.value;
        const photoURL = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;
        
        setError('');
        if (password.length < 6) {
          setError('Password must be at least 6 characters');
          return;
        }

        createUser(email, password)
        .then(result => {
          const loggedUser = result.user;
          console.log(loggedUser);
          updateUserData(result.user, name, photoURL);
        })
        .catch(error => {
          console.log(error)
          setError(error.message);
        })
    }

    const updateUserData = (user, name, photoURL) =>{
      updateProfile(user, {
        displayName:name, 
        photoURL:photoURL,
      })
      .then(() => {
        console.log("user name updated successfully");
      })
      .catch((error) => {
        setError(error.message);
      })
    }

    return (
      <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-slate-900/60 border border-slate-800/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl animate-fade-in-up relative overflow-hidden">
          
          {/* Decorative ambient background glows */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <h2 className="text-center text-3xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 via-yellow-500 to-rose-500 bg-clip-text text-transparent mb-2">
            Create Account
          </h2>
          <p className="text-slate-400 text-center text-sm mb-8">
            Join the premium community of food connoisseurs
          </p>

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-slate-300 font-medium text-sm mb-2" htmlFor="name">
                Full Name
              </label>
              <input 
                type="text" 
                name="name" 
                placeholder="Auguste Escoffier"
                className="w-full px-4 py-3 bg-slate-950/60 border border-slate-700/60 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-300"
                required 
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium text-sm mb-2" htmlFor="photo">
                Photo URL
              </label>
              <input 
                type="text" 
                name="photo" 
                placeholder="https://example.com/avatar.jpg"
                className="w-full px-4 py-3 bg-slate-950/60 border border-slate-700/60 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-300"
                required 
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium text-sm mb-2" htmlFor="email">
                Email Address
              </label>
              <input 
                type="email" 
                name="email" 
                placeholder="name@example.com" 
                className="w-full px-4 py-3 bg-slate-950/60 border border-slate-700/60 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-300"
                required 
              />
            </div>

            <div className="relative">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-slate-300 font-medium text-sm" htmlFor="password">
                  Password
                </label>
                <span 
                  onClick={() => setShow(!show)}
                  className="text-amber-500 hover:text-amber-400 text-xs font-semibold cursor-pointer select-none transition-colors duration-200"
                >
                  {show ? "Hide" : "Show"}
                </span>
              </div>
              <input 
                type={show ? 'text' : 'password'} 
                name="password" 
                placeholder="••••••••" 
                className="w-full px-4 py-3 bg-slate-950/60 border border-slate-700/60 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-300"
                required 
              />
            </div>

            <button 
              type="submit" 
              className="w-full py-3 mt-2 bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer text-center block"
            >
              Sign Up
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="text-amber-500 hover:text-amber-400 font-semibold hover:underline">
              Login
            </Link>
          </p>

          {error && (
            <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs text-center font-medium animate-pulse">
              {error}
            </div>
          )}

        </div>
      </div>
    );
};

export default Register;