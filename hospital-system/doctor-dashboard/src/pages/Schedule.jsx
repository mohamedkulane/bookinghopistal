import React, { useState, useEffect } from 'react'
import { Calendar, Clock, User, ChevronLeft, ChevronRight, Plus, Edit } from 'lucide-react'
import { format, addDays, subDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns'
import { appointmentService } from '../services/appointmentService'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { toast } from 'react-toastify'

const Schedule = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState('day') // 'day', 'week', 'month'
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedAppointment, setSelectedAppointment] = useState(null)

  useEffect(() => {
    fetchAppointments()
  }, [currentDate, viewMode])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const data = await appointmentService.getDoctorAppointments()
      setAppointments(data.data || [])
    } catch (error) {
      toast.error('Failed to fetch schedule')
    } finally {
      setLoading(false)
    }
  }

  const getAppointmentsForDate = (date) => {
    return appointments.filter(apt => 
      isSameDay(new Date(apt.date), date)
    ).sort((a, b) => a.time.localeCompare(b.time))
  }

  const getWeekDates = () => {
    const start = startOfWeek(currentDate, { weekStartsOn: 0 })
    const end = endOfWeek(currentDate, { weekStartsOn: 0 })
    return eachDayOfInterval({ start, end })
  }

  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0')
    return [
      `${hour}:00`,
      `${hour}:30`
    ]
  }).flat()

  const renderDayView = () => {
    const dayAppointments = getAppointmentsForDate(currentDate)

    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">
              {format(currentDate, 'EEEE, MMMM d, yyyy')}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentDate(subDays(currentDate, 1))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setCurrentDate(new Date())}
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Today
              </button>
              <button
                onClick={() => setCurrentDate(addDays(currentDate, 1))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-24 gap-2">
            {/* Time column */}
            <div className="col-span-1">
              {timeSlots.map(time => (
                <div key={time} className="h-12 border-b flex items-center justify-end pr-2">
                  <span className="text-xs text-gray-500">{time}</span>
                </div>
              ))}
            </div>

            {/* Schedule column */}
            <div className="col-span-23 relative">
              {timeSlots.map(time => (
                <div key={time} className="h-12 border-b border-gray-200"></div>
              ))}

              {/* Appointment blocks */}
              {dayAppointments.map(appointment => {
                const [hours, minutes] = appointment.time.split(':')
                const startHour = parseInt(hours) + (parseInt(minutes) / 60)
                const topPosition = startHour * 48 // 48px per hour (24px per 30min)

                return (
                  <div
                    key={appointment._id}
                    className="absolute left-0 right-0 rounded-lg border shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                    style={{
                      top: `${topPosition}px`,
                      height: '96px', // 2 hours
                      backgroundColor: getAppointmentColor(appointment.status)
                    }}
                    onClick={() => setSelectedAppointment(appointment)}
                  >
                    <div className="p-2 h-full">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-sm">{appointment.patientId?.name}</p>
                          <p className="text-xs text-gray-600">{appointment.time}</p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          appointment.status === 'approved' ? 'bg-green-100 text-green-800' :
                          appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {appointment.status}
                        </span>
                      </div>
                      {appointment.symptoms && (
                        <p className="text-xs mt-1 truncate">{appointment.symptoms}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm">Approved</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-sm">Pending</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-sm">Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <span className="text-sm">Available Slot</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderWeekView = () => {
    const weekDates = getWeekDates()

    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">
              Week {format(currentDate, 'w')} of {format(currentDate, 'yyyy')}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentDate(subDays(currentDate, 7))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setCurrentDate(new Date())}
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                This Week
              </button>
              <button
                onClick={() => setCurrentDate(addDays(currentDate, 7))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Weekday headers */}
            <div className="grid grid-cols-8 border-b">
              <div className="p-3 border-r font-medium">Time</div>
              {weekDates.map(date => (
                <div key={date.toString()} className="p-3 text-center border-r">
                  <p className="font-medium">{format(date, 'EEE')}</p>
                  <p className="text-sm text-gray-600">{format(date, 'd')}</p>
                </div>
              ))}
            </div>

            {/* Time slots */}
            {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map(time => (
              <div key={time} className="grid grid-cols-8 border-b">
                <div className="p-3 border-r text-sm text-gray-600">{time}</div>
                {weekDates.map(date => {
                  const dayAppointments = getAppointmentsForDate(date)
                  const appointment = dayAppointments.find(apt => apt.time === time)
                  
                  return (
                    <div key={date.toString()} className="p-3 border-r min-h-[80px]">
                      {appointment ? (
                        <div
                          className={`p-2 rounded text-sm cursor-pointer ${
                            appointment.status === 'approved' ? 'bg-green-50 border border-green-200' :
                            appointment.status === 'pending' ? 'bg-yellow-50 border border-yellow-200' :
                            'bg-gray-50 border border-gray-200'
                          }`}
                          onClick={() => setSelectedAppointment(appointment)}
                        >
                          <p className="font-medium truncate">{appointment.patientId?.name}</p>
                          <p className="text-xs text-gray-600">{appointment.time}</p>
                          <span className="text-xs px-1 rounded bg-white">
                            {appointment.status}
                          </span>
                        </div>
                      ) : (
                        <div className="text-center text-gray-400 text-sm py-4">
                          Available
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const getAppointmentColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-50 border-green-200'
      case 'pending': return 'bg-yellow-50 border-yellow-200'
      case 'completed': return 'bg-blue-50 border-blue-200'
      default: return 'bg-gray-50 border-gray-200'
    }
  }

  const AppointmentModal = ({ appointment, onClose }) => {
    if (!appointment) return null

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Appointment Details</h3>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <User className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold">{appointment.patientId?.name}</p>
                  <p className="text-sm text-gray-600">{appointment.patientId?.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Date & Time</p>
                  <p className="font-medium">
                    {format(new Date(appointment.date), 'MMM d, yyyy')} at {appointment.time}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    appointment.status === 'approved' ? 'bg-green-100 text-green-800' :
                    appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {appointment.status}
                  </span>
                </div>
              </div>

              {appointment.symptoms && (
                <div>
                  <p className="text-sm text-gray-500">Symptoms</p>
                  <p className="font-medium">{appointment.symptoms}</p>
                </div>
              )}

              {appointment.notes && (
                <div>
                  <p className="text-sm text-gray-500">Doctor Notes</p>
                  <p className="font-medium">{appointment.notes}</p>
                </div>
              )}

              <div>
                <p className="text-sm text-gray-500">Contact</p>
                <p className="font-medium">{appointment.patientId?.phone || 'Not provided'}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  // Navigate to appointments page with filter
                  window.location.href = `/appointments?id=${appointment._id}`
                }}
                className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
              >
                View Full Details
              </button>
              {appointment.status === 'pending' && (
                <button
                  onClick={() => {
                    appointmentService.updateAppointmentStatus(appointment._id, 'approved')
                    onClose()
                    fetchAppointments()
                  }}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Approve
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Schedule</h1>
          <p className="text-gray-500">View and manage your appointment schedule</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-gray-100 rounded-lg p-1">
            {['day', 'week'].map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-4 py-2 rounded capitalize ${
                  viewMode === mode
                    ? 'bg-white shadow'
                    : 'hover:bg-gray-200'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <button
            onClick={() => window.location.href = '/availability'}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Set Availability
          </button>
        </div>
      </div>

      {viewMode === 'day' ? renderDayView() : renderWeekView()}

      {/* Appointment Modal */}
      <AppointmentModal 
        appointment={selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
      />

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-full">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {appointments.filter(a => a.status === 'approved').length}
              </p>
              <p className="text-gray-500">Approved Appointments</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-100 p-3 rounded-full">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {getAppointmentsForDate(new Date()).length}
              </p>
              <p className="text-gray-500">Today's Appointments</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-full">
              <Edit className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {appointments.filter(a => a.status === 'pending').length}
              </p>
              <p className="text-gray-500">Pending Approval</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Schedule