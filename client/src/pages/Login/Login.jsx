import React, { useContext, useRef, useState } from "react";
import "./Login.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo1 from '../../images/google.png'
import logo2 from '../../images/github.png'
import { AuthContext } from "../../provider/AuthProvider";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const { googleSignIn, githubSignIn, signIn, resetPassword } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();
  const emailRef = useRef();

  const from = location.state?.from?.pathname || "/"

  const handleLogIn = (event) => {
    event.preventDefault();

    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;
    
    setError('')
    signIn(email, password)
    .then(result => {
      const loggedUser = result.user;
      console.log(loggedUser);
      navigate(from, { replace: true });
    })
    .catch(error => {
        setError(error.message);
        console.log(error);
    })
  };

  const handleResetPassword = (event) => {
    const email = emailRef.current.value;
    if (!email) {
      toast('Please provide your email address to reset password');
      return;
    }
    resetPassword(email)
    .then( () => {
      toast('Please check your email');
    })
    .catch(error => {
      console.log(error);
      setError(error.message);
    })
  };

  const handleGoogleSignIn = () => {
      setError('')
      googleSignIn()
      .then(result => {
        const logUser = result.user;
        console.log(logUser);
        navigate(from, { replace: true });
      })
      .catch(error => {
        setError(error.message);
          console.log(error);
      })
  }

  const handleGithubSignIn = () => {
    setError('')
    githubSignIn()
    .then(result => {
      const logUser = result.user;
      console.log(logUser);
      navigate(from, { replace: true });
    })
    .catch(error => {
      setError(error.message);
        console.log(error);
    })
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-slate-900/60 border border-slate-800/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl animate-fade-in-up relative overflow-hidden">
        
        {/* Decorative ambient background glows */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <h2 className="text-center text-3xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 via-yellow-500 to-rose-500 bg-clip-text text-transparent mb-2">
          Welcome Back
        </h2>
        <p className="text-slate-400 text-center text-sm mb-8">
          Savor the art of culinary excellence
        </p>

        <form onSubmit={handleLogIn} className="space-y-6">
          <div>
            <label className="block text-slate-300 font-medium text-sm mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              name="email"
              ref={emailRef}
              className="w-full px-4 py-3 bg-slate-950/60 border border-slate-700/60 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-300"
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
              type={show ? "text" : "password"}
              placeholder="••••••••"
              name="password"
              className="w-full px-4 py-3 bg-slate-950/60 border border-slate-700/60 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-300"
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer text-center block"
          >
            Login
          </button>
        </form>

        <div className="flex justify-between items-center mt-6 text-xs">
          <button 
            onClick={handleResetPassword} 
            className="text-amber-500 hover:text-amber-400 font-semibold transition-colors hover:underline bg-transparent border-none p-0 cursor-pointer"
          >
            Forgot Password?
          </button>
          
          <span className="text-slate-400">
            New to Tastebite?{" "}
            <Link to="/register" className="text-amber-500 hover:text-amber-400 font-semibold hover:underline">
              Create Account
            </Link>
          </span>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs text-center font-medium animate-pulse">
            {error}
          </div>
        )}

        <div className="relative flex items-center justify-center my-6">
          <div className="border-t border-slate-800/80 w-full"></div>
          <span className="absolute px-3 bg-slate-900/90 text-slate-500 text-xs font-semibold uppercase tracking-wider">
            Or continue with
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={handleGoogleSignIn}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-200 text-sm font-medium transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <img className="w-5 h-5" src={logo1} alt="Google" />
            <span>Google</span>
          </button>

          <button 
            onClick={handleGithubSignIn}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-200 text-sm font-medium transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <img className="w-5 h-5" src={logo2} alt="GitHub" />
            <span>GitHub</span>
          </button>
        </div>

      </div>
          </div>
  );
};

export default Login;