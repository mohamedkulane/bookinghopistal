import React, { useState } from 'react';
import { FaBell, FaSearch, FaCog, FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Header = () => {
  const [notifications] = useState([
    { id: 1, title: 'New appointment booked', time: '2 min ago' },
    { id: 2, title: 'System update available', time: '1 hour ago' },
    { id: 3, title: 'New patient registered', time: '3 hours ago' },
  ]);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Search */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search patients, doctors, appointments..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-admin-blue"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="relative">
              <button className="p-2 hover:bg-gray-100 rounded-full relative">
                <FaBell className="text-gray-600" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
            </div>

            {/* Settings */}
            <button className="p-2 hover:bg-gray-100 rounded-full">
             <Link to="/settings"><FaCog className="text-gray-600" /></Link> 
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-3">
              <img
                src="https://ui-avatars.com/api/?name=Admin&background=1e40af&color=fff&size=40"
                alt="Admin"
                className="w-10 h-10 rounded-full"
              />
              <div className="hidden md:block">
                <p className="font-medium">System Admin</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;