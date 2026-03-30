import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-center pointer-events-none">
      <div className="max-w-7xl w-full flex items-center justify-between pointer-events-auto bg-campusBg/70 backdrop-blur-xl border border-white/40 shadow-sm px-6 py-3 rounded-3xl">
        <Link to="/register" className="flex items-center gap-2 group">
          <div className="h-10 w-10 bg-campusBlue rounded-xl flex items-center justify-center text-white font-bold group-hover:bg-campusBlue/90 transition-colors">CC</div>
          <span className="text-xl font-bold tracking-tight text-gray-900">CampusCart</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-campusBlue transition-colors">Home</Link>
          <Link to="/marketplace" className="hover:text-campusBlue transition-colors">Marketplace</Link>
          <a href="#" className="hover:text-campusBlue transition-colors">About</a>
          <a href="#" className="hover:text-campusBlue transition-colors">Help</a>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end mr-1">
                <span className="text-xs font-bold text-gray-900">{user.name}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">{user.role}</span>
              </div>
              <button 
                onClick={logout}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold px-4 py-2 rounded-xl transition-all"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link 
                to="/login" 
                className="text-gray-700 text-sm font-bold px-4 py-2 hover:text-campusBlue transition-colors"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="bg-campusBlue text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-campusBlue/90 shadow-md shadow-campusBlue/20 transition-all"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
