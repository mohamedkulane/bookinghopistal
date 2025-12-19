import React, { useState, useEffect } from 'react';
import {
  FaUsers,
  FaUserMd,
  FaCalendarCheck,
  FaDollarSign,
  FaArrowUp,
  FaChartLine,
  FaUserInjured,
  FaClock,
  FaMoneyBillWave,
  FaReceipt,
  FaCalendarTimes,
  FaSync
} from 'react-icons/fa';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import api from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    todayAppointments: 0,
    pendingAppointments: 0,
    approvedAppointments: 0,
    cancelledAppointments: 0,
    completedAppointments: 0,
    todayApprovedAppointments: 0,
    todayRevenue: 0,
    totalRevenue: 0,
    weeklyRevenue: 0,
    monthlyRevenue: 0
  });

  const [recentAppointments, setRecentAppointments] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('week'); // week, month, year
  const [appointmentPrice, setAppointmentPrice] = useState(50); // Default price per appointment

  useEffect(() => {
    fetchDashboardData();
  }, [timeRange]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch stats
      const statsResponse = await api.get('/admin/stats');
      console.log('Stats response:', statsResponse.data);
      setStats(statsResponse.data);

      // Fetch recent appointments using the correct endpoint
      const appointmentsResponse = await api.get('/admin/appointments/recent');
      console.log('Appointments response:', appointmentsResponse.data);
      setRecentAppointments(appointmentsResponse.data || []);

      // Fetch recent payments - using the new endpoint
      try {
        const paymentsResponse = await api.get('/admin/payments?limit=5');
        console.log('Payments response:', paymentsResponse.data);
        setRecentPayments(paymentsResponse.data || []);
      } catch (paymentsError) {
        console.log('Payments endpoint not available, using appointments as fallback');
        setRecentPayments([]);
      }
      
    } catch (error) {
      console.error('Dashboard error details:', error.response || error);
      setError(error.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const appointmentsData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Appointments',
        data: [65, 59, 80, 81, 56, 55, 40],
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      },
      {
        label: 'Revenue ($)',
        data: [3250, 2950, 4000, 4050, 2800, 2750, 2000],
        backgroundColor: 'rgba(34, 197, 94, 0.5)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 1,
      }
    ],
  };

  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Monthly Revenue',
        data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 35000, 32000, 40000, 38000, 45000],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      }
    ],
  };

  const specializationData = {
    labels: ['Cardiology', 'Neurology', 'Orthopedics', 'Dermatology', 'Pediatrics'],
    datasets: [
      {
        data: [30, 25, 20, 15, 10],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(139, 92, 246, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)',
          'rgb(139, 92, 246)',
        ],
        borderWidth: 1,
      },
    ],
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

  const getPaymentStatusBadge = (status) => {
    switch(status) {
      case 'paid': return <span className="badge badge-success">Paid</span>;
      case 'pending': return <span className="badge badge-warning">Pending</span>;
      case 'failed': return <span className="badge badge-error">Failed</span>;
      case 'refunded': return <span className="badge badge-info">Refunded</span>;
      default: return <span className="badge badge-warning">{status}</span>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const calculateAppointmentRevenue = (appointment) => {
    if (appointment.status === 'approved' || appointment.status === 'completed') {
      return appointmentPrice;
    }
    return 0;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-admin-blue"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold text-red-700 mb-2">Error Loading Dashboard</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={fetchDashboardData}
            className="btn btn-primary flex items-center gap-2 mx-auto"
          >
            <FaSync /> Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600">Welcome back, Administrator</p>
        </div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <div className="relative">
            <select
              className="input"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
          <button 
            onClick={fetchDashboardData}
            className="btn btn-primary flex items-center gap-2"
          >
            <FaSync /> Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        <div className="stat-card border-l-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Patients</p>
              <h3 className="text-2xl font-bold mt-2">{stats.totalPatients.toLocaleString()}</h3>
           
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <FaUsers className="text-2xl text-green-600" />
            </div>
          </div>
        </div>

        <div className="stat-card border-l-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Doctors</p>
              <h3 className="text-2xl font-bold mt-2">{stats.totalDoctors}</h3>
             
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <FaUserMd className="text-2xl text-blue-600" />
            </div>
          </div>
        </div>

        <div className="stat-card border-l-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Today Appointments</p>
              <h3 className="text-2xl font-bold mt-2">{stats.todayAppointments}</h3>
            
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <FaClock className="text-2xl text-purple-600" />
            </div>
          </div>
        </div>

        <div className="stat-card border-l-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Pending Appointments</p>
              <h3 className="text-2xl font-bold mt-2">{stats.pendingAppointments}</h3>
            
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <FaUserInjured className="text-2xl text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="stat-card border-l-teal-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Approved Appointments</p>
              <h3 className="text-2xl font-bold mt-2">{stats.approvedAppointments}</h3>
           
            </div>
            <div className="p-3 bg-teal-50 rounded-lg">
              <FaCalendarCheck className="text-2xl text-teal-600" />
            </div>
          </div>
        </div>

        <div className="stat-card border-l-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Cancelled Appointments</p>
              <h3 className="text-2xl font-bold mt-2">{stats.cancelledAppointments}</h3>
             
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <FaCalendarTimes className="text-2xl text-red-600" />
            </div>
          </div>
        </div>

        <div className="stat-card border-l-indigo-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Today's Revenue</p>
              <h3 className="text-2xl font-bold mt-2">{formatCurrency(stats.todayRevenue)}</h3>
           
            </div>
            <div className="p-3 bg-indigo-50 rounded-lg">
              <FaMoneyBillWave className="text-2xl text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="stat-card border-l-emerald-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Revenue</p>
              <h3 className="text-2xl font-bold mt-2">{formatCurrency(stats.totalRevenue)}</h3>
          
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <FaDollarSign className="text-2xl text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Weekly Appointments</h3>
            <FaChartLine className="text-gray-400" />
          </div>
          <Bar 
            data={appointmentsData} 
            options={{ 
              responsive: true,
              plugins: {
                legend: {
                  display: true
                }
              }
            }} 
          />
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Appointment Status Distribution</h3>
            <FaCalendarCheck className="text-gray-400" />
          </div>
          <div className="h-64">
            <Pie 
              data={{
                labels: ['Approved', 'Pending', 'Completed', 'Cancelled'],
                datasets: [{
                  data: [
                    stats.approvedAppointments,
                    stats.pendingAppointments,
                    stats.completedAppointments,
                    stats.cancelledAppointments
                  ],
                  backgroundColor: [
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(239, 68, 68, 0.8)'
                  ],
                  borderColor: [
                    'rgb(16, 185, 129)',
                    'rgb(245, 158, 11)',
                    'rgb(59, 130, 246)',
                    'rgb(239, 68, 68)'
                  ],
                  borderWidth: 1,
                }]
              }} 
              options={{ 
                responsive: true,
                maintainAspectRatio: false
              }} 
            />
          </div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Recent Appointments</h3>
          <button className="btn btn-primary text-sm" onClick={() => window.location.href = '/appointments'}>
            View All
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Patient</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Doctor</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Date & Time</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.slice(0, 5).map((appointment) => (
                <tr key={appointment._id} className="border-b hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="font-medium">{appointment.patientId?.name || 'N/A'}</div>
                    <div className="text-sm text-gray-500">{appointment.patientId?.email || 'N/A'}</div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-medium">Dr. {appointment.doctorId?.name || 'N/A'}</div>
                    <div className="text-sm text-gray-500">{appointment.doctorId?.specialization || 'N/A'}</div>
                  </td>
                  <td className="py-4 px-4">
                    <div>{formatDate(appointment.date)}</div>
                    <div className="text-sm text-gray-500">{appointment.time || 'N/A'}</div>
                  </td>
                  <td className="py-4 px-4">
                    {getStatusBadge(appointment.status)}
                  </td>
                  <td className="py-4 px-4">
                    <div className={`font-medium ${appointment.status === 'approved' || appointment.status === 'completed' ? 'text-green-600' : 'text-gray-500'}`}>
                      {appointment.status === 'approved' || appointment.status === 'completed' 
                        ? formatCurrency(50)
                        : '$0'}
                    </div>
                  </td>
                </tr>
              ))}
              
              {recentAppointments.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-gray-500">
                    No recent appointments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Revenue Summary */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Revenue Summary</h3>
          <FaReceipt className="text-gray-400" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-100 rounded">
                <FaCalendarCheck className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Approved Revenue</p>
                <p className="text-xl font-bold text-blue-700">
                  {formatCurrency(stats.approvedAppointments * 50)}
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{stats.approvedAppointments} appointments × $50</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 rounded">
                <FaCalendarCheck className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed Revenue</p>
                <p className="text-xl font-bold text-green-700">
                  {formatCurrency(stats.completedAppointments * 50)}
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{stats.completedAppointments} appointments × $50</p>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-yellow-100 rounded">
                <FaUserInjured className="text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending Revenue</p>
                <p className="text-xl font-bold text-yellow-700">
                  {formatCurrency(0)}
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{stats.pendingAppointments} appointments × $0</p>
          </div>
          
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-red-100 rounded">
                <FaCalendarTimes className="text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Cancelled Revenue</p>
                <p className="text-xl font-bold text-red-700">
                  {formatCurrency(0)}
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{stats.cancelledAppointments} appointments × $0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;