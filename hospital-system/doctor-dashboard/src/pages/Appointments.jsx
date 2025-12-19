import React, { useState, useEffect } from 'react'
import { Calendar, Filter, Search, Download, RefreshCw } from 'lucide-react'
import { appointmentService } from '../services/appointmentService'
import AppointmentList from '../components/appointments/AppointmentList'
import AppointmentFilters from '../components/appointments/AppointmentFilters'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'
import { toast } from 'react-toastify'

const Appointments = () => {
  const [appointments, setAppointments] = useState([])
  const [filteredAppointments, setFilteredAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    status: 'all',
    date: '',
    sortBy: 'date_desc'
  })
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  useEffect(() => {
    fetchAppointments()
  }, [])

  useEffect(() => {
    filterAppointments()
  }, [appointments, filters, searchTerm])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await appointmentService.getDoctorAppointments()
      
      // Handle different response formats
      let appointmentsData = []
      if (Array.isArray(response)) {
        appointmentsData = response
      } else if (response && response.data) {
        appointmentsData = response.data
      } else if (response && response.appointments) {
        appointmentsData = response.appointments
      } else {
        // Fallback to mock data
        appointmentsData = getMockAppointments()
      }
      
      setAppointments(appointmentsData)
    } catch (error) {
      console.error('Error fetching appointments:', error)
      setError('Failed to load appointments. Please try again.')
      // Use mock data as fallback
      setAppointments(getMockAppointments())
    } finally {
      setLoading(false)
    }
  }

  const getMockAppointments = () => {
    return [
      {
        _id: '1',
        patientId: {
          _id: 'p1',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+252 61 123 4567'
        },
        date: new Date(Date.now() + 86400000), // Tomorrow
        time: '10:00',
        status: 'pending',
        symptoms: 'Headache and fever',
        notes: '',
        createdAt: new Date()
      },
      {
        _id: '2',
        patientId: {
          _id: 'p2',
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          phone: '+252 61 234 5678'
        },
        date: new Date(Date.now() + 172800000), // Day after tomorrow
        time: '14:00',
        status: 'approved',
        symptoms: 'Regular checkup',
        notes: 'Annual physical examination',
        createdAt: new Date(Date.now() - 86400000)
      },
      {
        _id: '3',
        patientId: {
          _id: 'p3',
          name: 'Michael Brown',
          email: 'michael@example.com',
          phone: '+252 61 345 6789'
        },
        date: new Date(Date.now() + 259200000), // 3 days
        time: '11:30',
        status: 'pending',
        symptoms: 'Back pain',
        notes: '',
        createdAt: new Date(Date.now() - 172800000)
      },
      {
        _id: '4',
        patientId: {
          _id: 'p4',
          name: 'Emily Wilson',
          email: 'emily@example.com',
          phone: '+252 61 456 7890'
        },
        date: new Date(Date.now() - 86400000), // Yesterday
        time: '15:00',
        status: 'completed',
        symptoms: 'Cough and cold',
        notes: 'Prescribed medication',
        createdAt: new Date(Date.now() - 259200000)
      },
      {
        _id: '5',
        patientId: {
          _id: 'p5',
          name: 'Robert Davis',
          email: 'robert@example.com',
          phone: '+252 61 567 8901'
        },
        date: new Date(),
        time: '09:00',
        status: 'approved',
        symptoms: 'Dental checkup',
        notes: 'Follow-up required',
        createdAt: new Date(Date.now() - 345600000)
      }
    ]
  }

  const filterAppointments = () => {
    let filtered = [...appointments]

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(apt =>
        apt.patientId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.patientId?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.patientId?.phone?.includes(searchTerm)
      )
    }

    // Apply status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter(apt => apt.status === filters.status)
    }

    // Apply date filter
    if (filters.date) {
      const filterDate = new Date(filters.date).toDateString()
      filtered = filtered.filter(apt =>
        new Date(apt.date).toDateString() === filterDate
      )
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const dateA = new Date(a.date)
      const dateB = new Date(b.date)

      switch (filters.sortBy) {
        case 'date_asc':
          return dateA - dateB
        case 'date_desc':
          return dateB - dateA
        case 'name_asc':
          return a.patientId?.name?.localeCompare(b.patientId?.name)
        case 'name_desc':
          return b.patientId?.name?.localeCompare(a.patientId?.name)
        default:
          return dateB - dateA
      }
    })

    setFilteredAppointments(filtered)
  }

  const handleStatusUpdate = async (id, status) => {
    try {
      await appointmentService.updateAppointmentStatus(id, status)
      toast.success(`Appointment ${status} successfully`)
      
      // Update local state
      setAppointments(prev =>
        prev.map(apt =>
          apt._id === id ? { ...apt, status } : apt
        )
      )
    } catch (error) {
      console.error('Error updating appointment status:', error)
      toast.error('Failed to update appointment')
    }
  }

  const exportToCSV = () => {
    if (filteredAppointments.length === 0) {
      toast.warning('No appointments to export')
      return
    }

    const headers = ['Date', 'Time', 'Patient', 'Email', 'Phone', 'Status', 'Symptoms']
    const csvData = filteredAppointments.map(apt => [
      new Date(apt.date).toLocaleDateString(),
      apt.time,
      apt.patientId?.name || 'N/A',
      apt.patientId?.email || 'N/A',
      apt.patientId?.phone || 'N/A',
      apt.status,
      apt.symptoms || 'N/A'
    ])

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `appointments_${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
    
    toast.success('Appointments exported successfully')
  }

  // Pagination
  const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedAppointments = filteredAppointments.slice(
    startIndex,
    startIndex + itemsPerPage
  )

  if (loading) return <LoadingSpinner />

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Appointments</h1>
          <p className="text-gray-500">Manage and view all patient appointments</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={fetchAppointments}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <ErrorMessage 
          message={error} 
          type="error"
          onDismiss={() => setError(null)}
          className="mb-6"
        />
      )}

      {/* Filters */}
      <div className="bg-white rounded-lg shadow mb-6">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="flex items-center gap-2 text-gray-500">
                <Filter className="h-5 w-5" />
                <span className="font-medium">Filters</span>
              </div>
              
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by patient name, email or phone..."
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4">
          <AppointmentFilters
            filters={filters}
            onFilterChange={(newFilters) => setFilters(newFilters)}
          />
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gray-500" />
              <span className="font-medium">
                {filteredAppointments.length} appointment{filteredAppointments.length !== 1 ? 's' : ''} found
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">
                Page {currentPage} of {totalPages || 1}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4">
          {filteredAppointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-500">No appointments found</h3>
              <p className="text-gray-400">
                {searchTerm || filters.status !== 'all' || filters.date
                  ? 'Try adjusting your filters'
                  : 'No appointments scheduled yet'
                }
              </p>
              {searchTerm || filters.status !== 'all' || filters.date ? (
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setFilters({ status: 'all', date: '', sortBy: 'date_desc' })
                  }}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Clear Filters
                </button>
              ) : null}
            </div>
          ) : (
            <>
              <AppointmentList
                appointments={paginatedAppointments}
                onStatusUpdate={handleStatusUpdate}
                showActions
              />
              
              {/* Pagination Footer */}
              {totalPages > 1 && (
                <div className="mt-6 pt-4 border-t flex justify-center">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCurrentPage(1)}
                      disabled={currentPage === 1}
                      className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-50"
                    >
                      First
                    </button>
                    
                    {[...Array(totalPages)].map((_, index) => {
                      // Show limited page numbers
                      const pageNumber = index + 1
                      if (
                        pageNumber === 1 ||
                        pageNumber === totalPages ||
                        (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={index}
                            onClick={() => setCurrentPage(pageNumber)}
                            className={`px-3 py-1 rounded ${
                              currentPage === pageNumber
                                ? 'bg-blue-600 text-white'
                                : 'border hover:bg-gray-50'
                            }`}
                          >
                            {pageNumber}
                          </button>
                        )
                      } else if (
                        pageNumber === currentPage - 2 ||
                        pageNumber === currentPage + 2
                      ) {
                        return <span key={index} className="px-2">...</span>
                      }
                      return null
                    })}
                    
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-50"
                    >
                      Last
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Appointments