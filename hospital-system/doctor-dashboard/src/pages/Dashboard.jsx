import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar
} from 'lucide-react'
import { appointmentService } from '../services/appointmentService'
import { useAuth } from '../contexts/AuthContext'
import AppointmentList from '../components/appointments/AppointmentList'
import LoadingSpinner from '../components/common/LoadingSpinner'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    today: 0,
    upcoming: 0,
    pending: 0,
    approved: 0,
    cancelled: 0
  })
  const [todayAppointments, setTodayAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Try to fetch today's appointments
      let todayData = []
      try {
        todayData = await appointmentService.getTodayAppointments()
      } catch (todayError) {
        console.log('Could not fetch today appointments, using fallback')
        // Fallback to all appointments and filter by today
        const allAppointments = await appointmentService.getDoctorAppointments()
        const today = new Date().toDateString()
        todayData = allAppointments.filter(apt => 
          new Date(apt.date).toDateString() === today
        )
      }
      
      setTodayAppointments(todayData || [])

      // Fetch all appointments for stats
      const appointments = await appointmentService.getDoctorAppointments()
      
      const today = new Date().toDateString()
      const todayCount = appointments.filter(apt => 
        new Date(apt.date).toDateString() === today
      ).length

      const upcomingCount = appointments.filter(apt => 
        new Date(apt.date) > new Date() && apt.status === 'approved'
      ).length

      setStats({
        today: todayCount,
        upcoming: upcomingCount,
        pending: appointments.filter(a => a.status === 'pending').length,
        approved: appointments.filter(a => a.status === 'approved').length,
        cancelled: appointments.filter(a => a.status === 'cancelled').length
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setError('Failed to load dashboard data')
      
      // Set default values
      setStats({
        today: 0,
        upcoming: 0,
        pending: 0,
        approved: 0,
        cancelled: 0
      })
      setTodayAppointments([])
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Today',
      value: stats.today,
      icon: CalendarDays,
      color: 'bg-blue-500',
      link: '/appointments?filter=today'
    },
    {
      title: 'Upcoming',
      value: stats.upcoming,
      icon: Clock,
      color: 'bg-green-500',
      link: '/appointments?filter=upcoming'
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: AlertCircle,
      color: 'bg-yellow-500',
      link: '/appointments?status=pending'
    },
    {
      title: 'Approved',
      value: stats.approved,
      icon: CheckCircle,
      color: 'bg-green-500',
      link: '/appointments?status=approved'
    },
    {
      title: 'Cancelled',
      value: stats.cancelled,
      icon: XCircle,
      color: 'bg-red-500',
      link: '/appointments?status=cancelled'
    }
  ]

  if (loading) return <LoadingSpinner />
  
  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <p className="text-red-700">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
          {/* Welcome Banner */}
      <div className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, Dr. {user?.name}!
        </h1>
        <p className="opacity-90">
          You have {stats.today} appointment{stats.today !== 1 ? 's' : ''} today
        </p>
      </div>


      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {statCards.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-full`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Today's Schedule */}
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Schedule
            </h2>
            <Link
              to="/schedule"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              View Full Schedule
            </Link>
          </div>
        </div>
        
        <div className="p-6">
          {todayAppointments.length > 0 ? (
            <AppointmentList appointments={todayAppointments} showActions />
          ) : (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No appointments scheduled for today</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              to="/availability"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <Clock className="h-4 w-4" />
              Set Availability
            </Link>
            <Link
              to="/appointments"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <Calendar className="h-4 w-4" />
              View All Appointments
            </Link>
            <Link
              to="/profile"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <Users className="h-4 w-4" />
              Update Profile
            </Link>
          </div>
        </div>

        {/* Notifications Preview */}
        <div className="bg-white rounded-lg shadow p-6 md:col-span-2">
          <h3 className="font-semibold mb-4">Recent Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="bg-blue-100 p-2 rounded-full">
                <Calendar className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium">New Appointment Request</p>
                <p className="text-sm text-gray-500">John Doe requested an appointment for tomorrow</p>
                <p className="text-xs text-gray-400 mt-1">10 minutes ago</p>
              </div>
            </div>
            <Link
              to="/notifications"
              className="block text-center text-blue-600 hover:text-blue-800 text-sm font-medium mt-4"
            >
              View All Notifications
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard;