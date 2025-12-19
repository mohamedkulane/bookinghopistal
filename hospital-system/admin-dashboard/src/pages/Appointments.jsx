import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaCalendarAlt, FaUserMd, FaUser, FaClock, FaEye, FaEdit, FaTrash, FaCheck, FaTimes, FaDollarSign } from 'react-icons/fa';
import api from '../services/api';
import toast from 'react-hot-toast';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedDate, setSelectedDate] = useState('');
  const [stats, setStats] = useState({
    totalAppointments: 0,
    pendingAppointments: 0,
    todayAppointments: 0,
    todayRevenue: 0
  });

  useEffect(() => {
    fetchAppointments();
    fetchDashboardStats();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await api.get('/admin/appointments');
      // Check if response.data is an object with appointments array
      if (response.data && response.data.appointments) {
        setAppointments(response.data.appointments);
      } else if (Array.isArray(response.data)) {
        setAppointments(response.data);
      } else {
        setAppointments([]);
        console.error('Unexpected response structure:', response.data);
      }
    } catch (error) {
      toast.error('Failed to load appointments');
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      console.log('Stats response:', response.data);
      
      // Calculate today's date
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];
      
      // Get today's appointments from the fetched appointments
      const appointmentsArray = Array.isArray(appointments) ? appointments : [];
      const todayAppointmentsList = appointmentsArray.filter(app => {
        if (!app.date) return false;
        const appointmentDate = new Date(app.date).toISOString().split('T')[0];
        return appointmentDate === todayStr;
      });
      
      // Calculate today's revenue
      const todayRevenue = todayAppointmentsList.reduce((total, app) => {
        if (app.status === 'approved' || app.status === 'completed') {
          return total + (app.amount || 50);
        }
        return total;
      }, 0);
      
      setStats({
        totalAppointments: response.data.totalAppointments || appointmentsArray.length,
        pendingAppointments: response.data.pendingAppointments || 
          appointmentsArray.filter(a => a.status === 'pending').length,
        todayAppointments: response.data.todayAppointments || todayAppointmentsList.length,
        todayRevenue: response.data.todayRevenue || todayRevenue
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Fallback calculations
      const appointmentsArray = Array.isArray(appointments) ? appointments : [];
      const today = new Date().toISOString().split('T')[0];
      const todayAppointmentsList = appointmentsArray.filter(app => {
        if (!app.date) return false;
        const appointmentDate = new Date(app.date).toISOString().split('T')[0];
        return appointmentDate === today;
      });
      
      const todayRevenue = todayAppointmentsList.reduce((total, app) => {
        if (app.status === 'approved' || app.status === 'completed') {
          return total + (app.amount || 50);
        }
        return total;
      }, 0);
      
      setStats({
        totalAppointments: appointmentsArray.length,
        pendingAppointments: appointmentsArray.filter(a => a.status === 'pending').length,
        todayAppointments: todayAppointmentsList.length,
        todayRevenue: todayRevenue
      });
    }
  };

  const updateAppointmentStatus = async (appointmentId, newStatus) => {
    try {
      await api.patch(`/admin/appointments/${appointmentId}/status`, {
        status: newStatus
      });
      toast.success(`Appointment ${newStatus} successfully`);
      
      // Refresh both appointments and stats
      await fetchAppointments();
      await fetchDashboardStats();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update appointment status');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'approved': return <span className="badge badge-success">Approved</span>;
      case 'pending': return <span className="badge badge-warning">Pending</span>;
      case 'completed': return <span className="badge badge-info">Completed</span>;
      case 'cancelled': return <span className="badge badge-error">Cancelled</span>;
      default: return <span className="badge badge-warning">{status}</span>;
    }
  };

  const getRevenueForAppointment = (appointment) => {
    if (appointment.status === 'approved' || appointment.status === 'completed') {
      return `$${appointment.amount || 50}`;
    }
    return '$0';
  };

  // Make sure appointments is always treated as an array
  const appointmentsArray = Array.isArray(appointments) ? appointments : [];

  const filteredAppointments = appointmentsArray.filter(appointment => {
    const patientName = appointment.patientId?.name || '';
    const doctorName = appointment.doctorId?.name || '';
    const symptoms = appointment.symptoms || '';
    
    const matchesSearch = 
      patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      symptoms.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || appointment.status === selectedStatus;
    
    const matchesDate = !selectedDate || 
      (appointment.date && new Date(appointment.date).toISOString().split('T')[0] === selectedDate);
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const uniqueDoctorNames = [...new Set(
    appointmentsArray
      .map(a => a.doctorId?.name)
      .filter(name => name && name.trim() !== '')
  )];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-admin-blue"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Appointments Management</h1>
        <p className="text-gray-600 mt-2">Manage all appointments in the system</p>
      </div>

      {/* Stats - WAA HALKAN LAGU FIX GAREYAY */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Appointments</p>
              <h3 className="text-2xl font-bold mt-2">{stats.totalAppointments.toLocaleString()}</h3>
            </div>
            <FaCalendarAlt className="text-2xl text-blue-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Pending</p>
              <h3 className="text-2xl font-bold mt-2">{stats.pendingAppointments}</h3>
            </div>
            <FaClock className="text-2xl text-yellow-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Today's Appointments</p>
              <h3 className="text-2xl font-bold mt-2">{stats.todayAppointments}</h3>
            </div>
            <FaCalendarAlt className="text-2xl text-green-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Revenue Today</p>
              <h3 className="text-2xl font-bold mt-2">
                ${stats.todayRevenue.toLocaleString()}
              </h3>
              <div className="flex items-center mt-2">
                <span className="text-sm text-gray-500">
                  {stats.todayAppointments} appointments today
                </span>
              </div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <FaDollarSign className="text-2xl text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="label">Search</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search appointments..."
                className="input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="label">Status</label>
            <div className="relative">
              <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                className="input pl-10"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label">Date</label>
            <input
              type="date"
              className="input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Doctor</label>
            <select className="input">
              <option value="">All Doctors</option>
              {uniqueDoctorNames.map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Patient</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Doctor</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Date & Time</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Revenue</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment) => {
                const appointmentDate = appointment.date ? new Date(appointment.date).toISOString().split('T')[0] : null;
                const today = new Date().toISOString().split('T')[0];
                const isToday = appointmentDate === today;
                
                return (
                  <tr key={appointment._id} className={`border-b hover:bg-gray-50 ${isToday ? 'bg-blue-50' : ''}`}>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://ui-avatars.com/api/?name=${appointment.patientId?.name || 'Patient'}&background=0ea5e9&color=fff&size=40`}
                          alt={appointment.patientId?.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="font-medium">{appointment.patientId?.name || 'N/A'}</p>
                          <p className="text-xs text-gray-500">{appointment.patientId?.email || 'N/A'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://ui-avatars.com/api/?name=${appointment.doctorId?.name || 'Doctor'}&background=1e40af&color=fff&size=40`}
                          alt={appointment.doctorId?.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="font-medium">Dr. {appointment.doctorId?.name || 'N/A'}</p>
                          <p className="text-xs text-gray-500">{appointment.doctorId?.specialization || 'N/A'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <FaCalendarAlt className="text-gray-400 text-sm" />
                        <div>
                          <p className="text-sm">{formatDate(appointment.date)}</p>
                          <p className="text-xs text-gray-500">{appointment.time || 'N/A'}</p>
                          {isToday && (
                            <span className="inline-block mt-1 px-2 py-0.5 text-xs bg-blue-100 text-blue-800 rounded">
                              Today
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(appointment.status)}
                    </td>
                    <td className="py-4 px-4">
                      <div className={`font-medium ${(appointment.status === 'approved' || appointment.status === 'completed') ? 'text-green-600' : 'text-gray-500'}`}>
                        {getRevenueForAppointment(appointment)}
                      </div>
                      {isToday && (appointment.status === 'approved' || appointment.status === 'completed') && (
                        <div className="text-xs text-green-500 mt-1">
                          +${appointment.amount || 50} to today's revenue
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded" title="View Details">
                          <FaEye />
                        </button>
                        {appointment.status === 'pending' && (
                          <>
                            <button
                              onClick={() => updateAppointmentStatus(appointment._id, 'approved')}
                              className="p-2 text-green-600 hover:bg-green-50 rounded"
                              title="Approve"
                            >
                              <FaCheck />
                            </button>
                            <button
                              onClick={() => updateAppointmentStatus(appointment._id, 'cancelled')}
                              className="p-2 text-red-600 hover:bg-red-50 rounded"
                              title="Cancel"
                            >
                              <FaTimes />
                            </button>
                          </>
                        )}
                        {appointment.status === 'approved' && (
                          <>
                            <button
                              onClick={() => updateAppointmentStatus(appointment._id, 'completed')}
                              className="p-2 text-teal-600 hover:bg-teal-50 rounded"
                              title="Mark as Completed"
                            >
                              <FaCheck />
                            </button>
                            <button
                              onClick={() => updateAppointmentStatus(appointment._id, 'cancelled')}
                              className="p-2 text-red-600 hover:bg-red-50 rounded"
                              title="Cancel"
                            >
                              <FaTimes />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredAppointments.length === 0 && (
          <div className="text-center py-12">
            <FaCalendarAlt className="text-5xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700">No appointments found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;