import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-campusBg border-t border-gray-100 py-16 px-8 flex flex-col items-center">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="flex flex-col col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="h-8 w-8 bg-campusBlue rounded-lg flex items-center justify-center text-white font-bold">CC</div>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">CampusCart</span>
          </Link>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Sustainable, local, and student-powered marketplace for everything you need on campus.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-2">Marketplace</h4>
          <Link to="/marketplace" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Browse All Items</Link>
          <Link to="/marketplace" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Textbooks</Link>
          <Link to="/marketplace" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Electronics</Link>
          <Link to="/marketplace" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Gear</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-2">Company</h4>
          <a href="#" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">About Us</a>
          <a href="#" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Careers</a>
          <a href="#" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Privacy Policy</a>
          <a href="#" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Terms of Service</a>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-2">Support</h4>
          <a href="#" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Support Center</a>
          <a href="#" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Safety Tips</a>
          <a href="#" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Contact Us</a>
          <a href="#" className="text-gray-500 hover:text-campusBlue transition-colors text-sm font-medium">Feedback</a>
        </div>
      </div>
      
      <div className="max-w-7xl w-full border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-medium tracking-wide gap-4">
        <span>© 2024 CampusCart Inc. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-campusBlue transition-colors uppercase tracking-widest">Twitter</a>
          <a href="#" className="hover:text-campusBlue transition-colors uppercase tracking-widest">Instagram</a>
          <a href="#" className="hover:text-campusBlue transition-colors uppercase tracking-widest">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
