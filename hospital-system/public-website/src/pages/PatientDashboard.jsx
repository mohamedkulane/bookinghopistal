import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCalendarAlt, 
  FaClock, 
  FaUserMd, 
  FaBell, 
  FaPlus, 
  FaHistory,
  FaFileMedical,
  FaArrowRight,
  FaCheckCircle,
  FaExclamationTriangle,
  FaCalendarCheck,
  FaUserInjured,
  FaChevronRight,
  FaDownload,
  FaEye,
  FaTimesCircle
} from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalAppointments: 0,
    upcoming: 0,
    completed: 0,
    pending: 0
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      const appointmentsRes = await axios.get('http://localhost:5000/api/appointments/patient', config);
      setAppointments(appointmentsRes.data);

      const total = appointmentsRes.data.length;
      const upcoming = appointmentsRes.data.filter(a => 
        new Date(a.date) > new Date() && a.status === 'approved'
      ).length;
      const completed = appointmentsRes.data.filter(a => 
        a.status === 'completed'
      ).length;
      const pending = appointmentsRes.data.filter(a => 
        a.status === 'pending'
      ).length;

      setStats({
        totalAppointments: total,
        upcoming,
        completed,
        pending
      });

      setNotifications([
        { id: 1, title: 'Appointment Reminder', message: 'Your appointment with Dr. Sarah is tomorrow at 10:30 AM', time: '2 hours ago', read: false },
        { id: 2, title: 'Prescription Ready', message: 'Your prescription has been updated', time: '1 day ago', read: true },
        { id: 3, title: 'Test Results', message: 'Lab results are available for download', time: '2 days ago', read: false },
      ]);

    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending': 
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-200">Pending</span>;
      case 'approved': 
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#16C79A]/10 text-[#16C79A] border border-[#16C79A]/20">Approved</span>;
      case 'cancelled': 
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">Cancelled</span>;
      case 'completed': 
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#11698E]/10 text-[#11698E] border border-[#11698E]/20">Completed</span>;
      default: 
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-700 border border-gray-200">{status}</span>;
    }
  };

  const formatDate = (dateString) => {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#16C79A]"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 bg-[#F8F1F1] min-h-screen">
      {/* Welcome Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#19456B]">
              Welcome back, <span className="text-[#16C79A]">{user?.name?.split(' ')[0]}!</span>
            </h1>
            <p className="text-[#11698E] mt-2">Here's your healthcare overview</p>
          </div>
          <Link 
            to="/patient/book-appointment" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#16C79A] to-[#11698E] text-white font-medium rounded-xl hover:shadow-lg transition-all duration-200"
          >
            <FaPlus />
            Book Appointment
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Appointments */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#19456B]/10 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#19456B]/70 text-sm font-medium">Total Appointments</p>
              <h3 className="text-3xl font-bold mt-2 text-[#19456B]">{stats.totalAppointments}</h3>
            </div>
            <div className="p-4 bg-gradient-to-br from-[#16C79A]/10 to-[#16C79A]/5 rounded-xl">
              <FaCalendarAlt className="text-2xl text-[#16C79A]" />
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#16C79A]/20 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#19456B]/70 text-sm font-medium">Upcoming</p>
              <h3 className="text-3xl font-bold mt-2 text-[#16C79A]">{stats.upcoming}</h3>
            </div>
            <div className="p-4 bg-gradient-to-br from-[#16C79A]/20 to-[#16C79A]/10 rounded-xl">
              <FaClock className="text-2xl text-[#16C79A]" />
            </div>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#11698E]/20 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#19456B]/70 text-sm font-medium">Completed</p>
              <h3 className="text-3xl font-bold mt-2 text-[#11698E]">{stats.completed}</h3>
            </div>
            <div className="p-4 bg-gradient-to-br from-[#11698E]/20 to-[#11698E]/10 rounded-xl">
              <FaCheckCircle className="text-2xl text-[#11698E]" />
            </div>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-white rounded-2xl shadow-sm border border-yellow-500/20 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#19456B]/70 text-sm font-medium">Pending</p>
              <h3 className="text-3xl font-bold mt-2 text-yellow-600">{stats.pending}</h3>
            </div>
            <div className="p-4 bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 rounded-xl">
              <FaExclamationTriangle className="text-2xl text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Upcoming Appointments */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Appointments */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#19456B]/10 overflow-hidden">
            <div className="p-6 border-b border-[#19456B]/10 bg-gradient-to-r from-white to-[#F8F1F1]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#19456B]">Upcoming Appointments</h2>
                  <p className="text-sm text-[#11698E] mt-1">Your scheduled visits</p>
                </div>
                <Link 
                  to="/patient/appointments" 
                  className="inline-flex items-center gap-2 text-[#16C79A] hover:text-[#11698E] text-sm font-medium"
                >
                  View All
                  <FaChevronRight size={12} />
                </Link>
              </div>
            </div>

            {appointments.filter(a => a.status === 'approved' && new Date(a.date) > new Date()).length > 0 ? (
              <div className="p-6">
                <div className="space-y-4">
                  {appointments
                    .filter(a => a.status === 'approved' && new Date(a.date) > new Date())
                    .slice(0, 3)
                    .map((appointment) => (
                      <div 
                        key={appointment._id} 
                        className="flex items-center justify-between p-5 bg-gradient-to-r from-white to-[#F8F1F1] border border-[#19456B]/10 rounded-xl hover:shadow-md transition-all duration-200"
                      >
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-gradient-to-br from-[#16C79A]/10 to-[#11698E]/10 rounded-xl">
                            <FaUserMd className="text-xl text-[#16C79A]" />
                          </div>
                          <div>
                            <h4 className="font-bold text-[#19456B]">
                              {appointment.doctorId?.name || 'Doctor'}
                            </h4>
                            <div className="flex flex-wrap items-center gap-3 text-sm text-[#11698E] mt-1">
                              <span className="inline-flex items-center gap-1 bg-[#F8F1F1] px-2 py-1 rounded">
                                <FaCalendarAlt size={12} />
                                {formatDate(appointment.date)}
                              </span>
                              <span className="inline-flex items-center gap-1 bg-[#F8F1F1] px-2 py-1 rounded">
                                <FaClock size={12} />
                                {appointment.time}
                              </span>
                            </div>
                            <div className="mt-2">
                              {getStatusBadge(appointment.status)}
                            </div>
                          </div>
                        </div>
                        <Link 
                          to={`/patient/appointments`}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#16C79A] to-[#11698E] text-white text-sm font-medium rounded-lg hover:shadow-md"
                        >
                          View
                          <FaChevronRight size={10} />
                        </Link>
                      </div>
                    ))}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="text-[#11698E]/30 text-5xl mb-4">📅</div>
                <h4 className="text-lg font-semibold text-[#19456B] mb-2">
                  No upcoming appointments
                </h4>
                <p className="text-[#11698E] mb-4">
                  Book your next appointment with our expert doctors
                </p>
                <Link to="/patient/book-appointment" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#16C79A] to-[#11698E] text-white font-medium rounded-xl hover:shadow-lg">
                  <FaPlus />
                  Book Appointment
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Notifications & Quick Actions */}
        <div className="space-y-6">
        

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#19456B]/10 overflow-hidden">
            <div className="p-6 border-b border-[#19456B]/10 bg-gradient-to-r from-white to-[#F8F1F1]">
              <h2 className="text-xl font-bold text-[#19456B]">Quick Actions</h2>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <Link
                  to="/patient/book-appointment"
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-[#16C79A]/10 to-[#16C79A]/5 text-[#19456B] rounded-xl hover:shadow-md transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg group-hover:bg-[#16C79A] group-hover:text-white transition-colors">
                      <FaPlus className="text-[#16C79A] group-hover:text-white" />
                    </div>
                    <span className="font-medium">Book New Appointment</span>
                  </div>
                  <FaChevronRight className="text-[#16C79A] group-hover:text-[#19456B]" />
                </Link>
                <Link
                  to="/patient/profile"
                  className="flex items-center justify-between w-full p-4 bg-gradient-to-r from-[#16C79A]/20 to-[#11698E]/10 text-[#19456B] rounded-xl hover:shadow-md transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg group-hover:bg-gradient-to-r group-hover:from-[#16C79A] group-hover:to-[#11698E] group-hover:text-white transition-colors">
                      <FaUserInjured className="text-[#16C79A] group-hover:text-white" />
                    </div>
                    <span className="font-medium">Update Profile</span>
                  </div>
                  <FaChevronRight className="text-[#16C79A]" />
                </Link>
              </div>
            </div>
          </div>



          {/* Emergency Contact */}
          <div className="bg-white rounded-2xl shadow-sm border border-red-200 overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-red-50 to-white">
              <div className="flex items-start gap-3 mb-3">
                <div className="text-red-600 text-2xl">🚨</div>
                <div>
                  <h3 className="font-bold text-red-700">Emergency Contact</h3>
                  <div className="w-12 h-1 bg-red-200 rounded-full mt-1"></div>
                </div>
              </div>
              <p className="text-red-600 mb-4 text-sm">
                For life-threatening emergencies, call immediately:
              </p>
              <a 
                href="tel:+252611234567" 
                className="inline-flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-200"
              >
                <FaTimesCircle className="animate-pulse" />
                +252 61 123 4567
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Appointments Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#19456B]/10 mt-6 overflow-hidden">
        <div className="p-6 border-b border-[#19456B]/10 bg-gradient-to-r from-white to-[#F8F1F1]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#19456B]">Recent Appointments</h2>
              <p className="text-sm text-[#11698E] mt-1">All your appointments at a glance</p>
            </div>
            <Link 
              to="/patient/appointments" 
              className="inline-flex items-center gap-2 text-[#16C79A] hover:text-[#11698E] text-sm font-medium"
            >
              View All
              <FaChevronRight size={12} />
            </Link>
          </div>
        </div>
        
        {appointments.length > 0 ? (
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#19456B]/10">
                    <th className="text-left py-3 px-4 text-[#19456B] font-bold">Doctor</th>
                    <th className="text-left py-3 px-4 text-[#19456B] font-bold">Date & Time</th>
                    <th className="text-left py-3 px-4 text-[#19456B] font-bold">Status</th>
                    <th className="text-left py-3 px-4 text-[#19456B] font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.slice(0, 5).map((appointment) => (
                    <tr key={appointment._id} className="border-b border-[#19456B]/10 hover:bg-[#F8F1F1] transition-colors">
                      <td className="py-4 px-4">
                        <div className="font-bold text-[#19456B]">{appointment.doctorId?.name || 'Doctor'}</div>
                        <div className="text-sm text-[#11698E]">{appointment.doctorId?.specialization || 'Specialization'}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-medium text-[#19456B]">{formatDate(appointment.date)}</div>
                        <div className="text-sm text-[#11698E]">{appointment.time}</div>
                      </td>
                      <td className="py-4 px-4">
                        {getStatusBadge(appointment.status)}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <button className="inline-flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-[#16C79A]/10 to-[#16C79A]/5 text-[#16C79A] text-sm font-medium rounded-lg hover:shadow-md">
                            <FaEye size={12} />
                            View
                          </button>
                          {appointment.status === 'pending' && (
                            <button className="inline-flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-red-500/10 to-red-500/5 text-red-600 text-sm font-medium rounded-lg hover:shadow-md">
                              <FaTimesCircle size={12} />
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center">
            <FaCalendarCheck className="text-5xl text-[#11698E]/30 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-[#19456B] mb-2">
              No appointments yet
            </h4>
            <p className="text-[#11698E] mb-4">
              Book your first appointment with our expert doctors
            </p>
            <Link to="/patient/book-appointment" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#16C79A] to-[#11698E] text-white font-medium rounded-xl hover:shadow-lg">
              <FaPlus />
              Book Appointment
            </Link>
          </div>
        )}
      </div>
      
    </div>
  );
};

export default PatientDashboard;