import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaHome,
  FaUserMd,
  FaUsers,
  FaCalendarAlt,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaHospital,
  FaFileMedical,
  FaChevronRight,
  FaBell,
  FaUserCircle
} from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();

  const menuItems = [
    { path: '/dashboard', icon: FaHome, label: 'Dashboard' },
    { path: '/doctors', icon: FaUserMd, label: 'Doctors' },
    { path: '/patients', icon: FaUsers, label: 'Patients' },
    { path: '/appointments', icon: FaCalendarAlt, label: 'Appointments' },
    { path: '/reports', icon: FaChartBar, label: 'Reports' },
    { path: '/settings', icon: FaCog, label: 'Settings' },
  ];

  return (
    <div className="fixed left-0 top-0 w-72 h-screen bg-gradient-to-b from-[#19456B] to-[#0d2c4a] text-white z-40 flex flex-col shadow-2xl border-r border-[#16C79A]/20">
      {/* Logo Section */}
      <div className="p-6 border-b border-[#16C79A]/20">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-[#16C79A] to-[#11698E] rounded-xl shadow-lg">
            <FaHospital className="text-2xl" />
          </div>
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-[#16C79A] bg-clip-text text-transparent">
              MedCare Admin
            </h2>
            <p className="text-sm text-[#16C79A]/70 mt-1">Hospital Management System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 overflow-y-auto">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-[#16C79A]/70 font-semibold mb-4 px-2">Main Menu</p>
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-to-r from-[#16C79A] to-[#11698E] text-white shadow-lg'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${({ isActive }) => isActive ? 'bg-white/20' : 'bg-white/5'}`}>
                      <item.icon className={({ isActive }) => isActive ? 'text-white' : 'text-[#16C79A]'} />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <FaChevronRight className="text-[#16C79A] opacity-0 group-hover:opacity-100 transition-opacity" size={12} />
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

    
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-[#16C79A]/20 bg-gradient-to-t from-[#0d2c4a] to-transparent">
       

        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3.5 text-red-400 hover:text-red-300 hover:bg-red-900/10 rounded-xl transition-all duration-200 group"
        >
          <div className="p-2.5 rounded-lg bg-red-500/10 group-hover:bg-red-500/20">
            <FaSignOutAlt />
          </div>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;