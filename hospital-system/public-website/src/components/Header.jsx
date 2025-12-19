import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHospital, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <FaHospital className="text-3xl text-hospital-blue" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">MediCare Hospital</h1>
              <p className="text-sm text-gray-600">Quality Healthcare for All</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-hospital-blue font-medium">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-hospital-blue font-medium">About</Link>
            <Link to="/doctors" className="text-gray-700 hover:text-hospital-blue font-medium">Doctors</Link>
            <Link to="/contact" className="text-gray-700 hover:text-hospital-blue font-medium">Contact</Link>
            
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/patient/dashboard" className="btn btn-primary">
                  My Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-gray-600 hover:text-hospital-blue">Login</Link>
                <Link to="/register" className="btn btn-primary">Register</Link>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col gap-4">
              <Link to="/" className="text-gray-700 hover:text-hospital-blue" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-hospital-blue" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/doctors" className="text-gray-700 hover:text-hospital-blue" onClick={() => setIsMenuOpen(false)}>Doctors</Link>
              <Link to="/contact" className="text-gray-700 hover:text-hospital-blue" onClick={() => setIsMenuOpen(false)}>Contact</Link>
              
              {user ? (
                <>
                  <Link to="/patient/dashboard" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>
                    My Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left text-red-600 hover:text-red-700"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-600 hover:text-hospital-blue" onClick={() => setIsMenuOpen(false)}>Login</Link>
                  <Link to="/register" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>Register</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;