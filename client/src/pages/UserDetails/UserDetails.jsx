import React, { useContext } from 'react';
import './UserDetails.css';
import { AuthContext } from '../../provider/AuthProvider';
import { Link } from 'react-router-dom';

const UserDetails = () => {
  const { user } = useContext(AuthContext);
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full bg-slate-900/60 border border-slate-800/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl animate-fade-in-up relative overflow-hidden">
        {/* Decorative background glows */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="user-container">
          <div className="mx-auto text-center user">
            <img className="w-36 sm:w-56 lg:w-64 rounded-full mx-auto" src={user?.photoURL} alt="" />
          </div>
          <h2 className="text-2xl sm:text-4xl text-sky-950 font-extrabold text-center user-title">USER NAME</h2>
          <h4 className="text-center text-lg sm:text-xl font-bold my-4 user-title">{user?.displayName}</h4>
          <p className="text-center text-gray-600">User Id: {user?.uid}</p>
          <div className="mt-4">
            {/* The button to open modal */}
            <div className="text-center">
              <label htmlFor="my-modal" className="btn text-center btn-sm btn-outline">Update Profile</label>
            </div>
            {/* Modal markup */}
            <input type="checkbox" id="my-modal" className="modal-toggle" />
            <div className="modal">
              <div className="modal-box">
                <h3 className="font-bold text-lg">Are you sure you want to update your profile picture?!</h3>
                <form className="mt-8">
                  <div className="form-control">
                    <label htmlFor="name">Upgrade your Display Name</label>
                    <input type="text" placeholder="name" />
                  </div>
                  <div className="form-control">
                    <label htmlFor="photo">Upgrade your profile photo</label>
                    <input type="text" placeholder="photo url" />
                  </div>
                </form>
                <div className="modal-action">
                  <label htmlFor="my-modal" className="btn btn-outline btn-sm">Confirm!</label>
                </div>
              </div>
            </div>
            <Link to="/">
              <div className="text-center mt-2 mb-4">
                {user && <button className="text-center btn btn-ghost btn-sm">Go Back Home Page</button>}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;