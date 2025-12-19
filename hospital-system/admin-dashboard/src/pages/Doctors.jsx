import React, { useState, useEffect } from 'react';
import { 
  FaPlus, FaSearch, FaEdit, FaTrash, FaUserMd, 
  FaFilter, FaEye, FaPhone, FaEnvelope, FaCalendarAlt,
  FaTimes, FaCheck, FaClock, FaUserInjured
} from 'react-icons/fa';
import api from '../services/api';
import toast from 'react-hot-toast';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedSpecialization, setSelectedSpecialization] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [doctorAppointments, setDoctorAppointments] = useState([]);
  const [loadingAppointments, setLoadingAppointments] = useState(false);
  
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    email: '',
    password: '',
    specialization: '',
    phone: '',
    availableTime: [{ day: 'Monday', startTime: '09:00', endTime: '17:00' }]
  });

  const [editDoctor, setEditDoctor] = useState({
    name: '',
    email: '',
    specialization: '',
    phone: '',
    status: 'active',
    availableTime: []
  });

  const specializations = [
    'Cardiology',
    'Dermatology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Gynecology',
    'General Medicine',
    'Dentistry',
    'Psychiatry',
    'Ophthalmology'
  ];

  const daysOfWeek = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
  ];

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/doctors');
      setDoctors(response.data);
    } catch (error) {
      toast.error('Failed to load doctors');
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctorDetails = async (doctorId) => {
    try {
      const response = await api.get(`/admin/doctors/${doctorId}`);
      setEditDoctor({
        name: response.data.name,
        email: response.data.email,
        specialization: response.data.specialization || '',
        phone: response.data.phone || '',
        status: response.data.isActive ? 'active' : 'inactive',
        availableTime: response.data.availableTime || [{ day: 'Monday', startTime: '09:00', endTime: '17:00' }]
      });
    } catch (error) {
      toast.error('Failed to load doctor details');
    }
  };

  const fetchDoctorAppointments = async (doctorId) => {
    try {
      setLoadingAppointments(true);
      const response = await api.get(`/appointments/doctor/${doctorId}`);
      setDoctorAppointments(response.data);
    } catch (error) {
      toast.error('Failed to load appointments');
    } finally {
      setLoadingAppointments(false);
    }
  };

  const handleViewDoctor = async (doctor) => {
    setSelectedDoctor(doctor);
    setShowViewModal(true);
    await fetchDoctorAppointments(doctor._id);
  };

  const handleEditDoctor = async (doctor) => {
    setSelectedDoctor(doctor);
    await fetchDoctorDetails(doctor._id);
    setShowEditModal(true);
  };

  const handleUpdateDoctor = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/admin/doctors/${selectedDoctor._id}`, editDoctor);
      toast.success('Doctor updated successfully');
      setShowEditModal(false);
      fetchDoctors();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update doctor');
    }
  };

  const handleStatusToggle = async (doctorId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    
    try {
      await api.patch(`/admin/doctors/${doctorId}/status`, { status: newStatus });
      toast.success(`Doctor ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`);
      fetchDoctors();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (doctorId) => {
    if (!window.confirm('Are you sure you want to delete this doctor? This action cannot be undone.')) return;

    try {
      await api.delete(`/admin/doctors/${doctorId}`);
      toast.success('Doctor deleted successfully');
      fetchDoctors();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete doctor');
    }
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/doctors', newDoctor);
      toast.success('Doctor added successfully');
      setShowAddModal(false);
      setNewDoctor({
        name: '',
        email: '',
        password: '',
        specialization: '',
        phone: '',
        availableTime: [{ day: 'Monday', startTime: '09:00', endTime: '17:00' }]
      });
      fetchDoctors();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add doctor');
    }
  };

  const addAvailableTimeSlot = () => {
    setEditDoctor({
      ...editDoctor,
      availableTime: [...editDoctor.availableTime, { day: 'Monday', startTime: '09:00', endTime: '17:00' }]
    });
  };

  const removeAvailableTimeSlot = (index) => {
    const updatedTimeSlots = [...editDoctor.availableTime];
    updatedTimeSlots.splice(index, 1);
    setEditDoctor({ ...editDoctor, availableTime: updatedTimeSlots });
  };

  const updateTimeSlot = (index, field, value) => {
    const updatedTimeSlots = [...editDoctor.availableTime];
    updatedTimeSlots[index][field] = value;
    setEditDoctor({ ...editDoctor, availableTime: updatedTimeSlots });
  };

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = selectedSpecialization === 'all' || 
                                 doctor.specialization === selectedSpecialization;
    const matchesStatus = selectedStatus === 'all' || 
                         (selectedStatus === 'active' ? doctor.isActive : !doctor.isActive);
    return matchesSearch && matchesSpecialization && matchesStatus;
  });

  const getStatusColor = (isActive) => {
    return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-admin-blue"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Doctors Management</h1>
          <p className="text-gray-600 mt-2">Manage all doctors in the system</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary flex items-center gap-2 mt-4 md:mt-0"
        >
          <FaPlus />
          Add New Doctor
        </button>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="label">Search Doctors</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, or specialization..."
                className="input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div>
            <label className="label">Specialization</label>
            <div className="relative">
              <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                className="input pl-10"
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
              >
                <option value="all">All Specializations</option>
                {specializations.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div>
            <label className="label">Status</label>
            <select
              className="input"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          
          <div>
            <label className="label">Sort By</label>
            <select className="input">
              <option>Name (A-Z)</option>
              <option>Name (Z-A)</option>
              <option>Newest First</option>
              <option>Oldest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Doctors Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Doctor</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Specialization</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Contact</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doctor) => (
                <tr key={doctor._id} className="border-b hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://ui-avatars.com/api/?name=${doctor.name}&background=0ea5e9&color=fff&size=48`}
                        alt={doctor.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-medium">Dr. {doctor.name}</p>
                        <p className="text-sm text-gray-500">ID: {doctor._id?.slice(-6)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="badge badge-info">{doctor.specialization || 'N/A'}</span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <FaEnvelope className="text-gray-400" />
                        <span>{doctor.email}</span>
                      </div>
                      {doctor.phone && (
                        <div className="flex items-center gap-2 text-sm">
                          <FaPhone className="text-gray-400" />
                          <span>{doctor.phone}</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`badge ${getStatusColor(doctor.isActive)}`}>
                      {doctor.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleViewDoctor(doctor)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        title="View Details"
                      >
                        <FaEye />
                      </button>
                      <button 
                        onClick={() => handleEditDoctor(doctor)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded"
                        title="Edit Doctor"
                      >
                        <FaEdit />
                      </button>
                      <button 
                        onClick={() => handleStatusToggle(doctor._id, doctor.isActive ? 'active' : 'inactive')}
                        className={`p-2 rounded ${doctor.isActive ? 'text-yellow-600 hover:bg-yellow-50' : 'text-green-600 hover:bg-green-50'}`}
                        title={doctor.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {doctor.isActive ? <FaTimes /> : <FaCheck />}
                      </button>
                      <button 
                        onClick={() => handleDelete(doctor._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                        title="Delete Doctor"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <FaUserMd className="text-5xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700">No doctors found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </div>
        )}
      </div>

      {/* Add Doctor Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-xl font-semibold">Add New Doctor</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={handleAddDoctor} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Full Name *</label>
                  <input
                    type="text"
                    className="input"
                    value={newDoctor.name}
                    onChange={(e) => setNewDoctor({...newDoctor, name: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="label">Email *</label>
                  <input
                    type="email"
                    className="input"
                    value={newDoctor.email}
                    onChange={(e) => setNewDoctor({...newDoctor, email: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="label">Password *</label>
                  <input
                    type="password"
                    className="input"
                    value={newDoctor.password}
                    onChange={(e) => setNewDoctor({...newDoctor, password: e.target.value})}
                    required
                    minLength="6"
                  />
                </div>
                
                <div>
                  <label className="label">Specialization *</label>
                  <select
                    className="input"
                    value={newDoctor.specialization}
                    onChange={(e) => setNewDoctor({...newDoctor, specialization: e.target.value})}
                    required
                  >
                    <option value="">Select Specialization</option>
                    {specializations.map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="label">Phone Number</label>
                  <input
                    type="tel"
                    className="input"
                    value={newDoctor.phone}
                    onChange={(e) => setNewDoctor({...newDoctor, phone: e.target.value})}
                    placeholder="+252 61 123 4567"
                  />
                </div>
              </div>
              
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary flex-1"
                >
                  Add Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Doctor Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-xl font-semibold">Edit Doctor</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={handleUpdateDoctor} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Full Name *</label>
                  <input
                    type="text"
                    className="input"
                    value={editDoctor.name}
                    onChange={(e) => setEditDoctor({...editDoctor, name: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="label">Email *</label>
                  <input
                    type="email"
                    className="input"
                    value={editDoctor.email}
                    onChange={(e) => setEditDoctor({...editDoctor, email: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="label">Specialization *</label>
                  <select
                    className="input"
                    value={editDoctor.specialization}
                    onChange={(e) => setEditDoctor({...editDoctor, specialization: e.target.value})}
                    required
                  >
                    <option value="">Select Specialization</option>
                    {specializations.map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="label">Phone Number</label>
                  <input
                    type="tel"
                    className="input"
                    value={editDoctor.phone}
                    onChange={(e) => setEditDoctor({...editDoctor, phone: e.target.value})}
                    placeholder="+252 61 123 4567"
                  />
                </div>
                
                <div>
                  <label className="label">Status</label>
                  <select
                    className="input"
                    value={editDoctor.status}
                    onChange={(e) => setEditDoctor({...editDoctor, status: e.target.value})}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="label">Available Time Slots</label>
                  <button
                    type="button"
                    onClick={addAvailableTimeSlot}
                    className="text-sm text-admin-blue hover:text-admin-dark-blue flex items-center gap-1"
                  >
                    <FaPlus /> Add Time Slot
                  </button>
                </div>
                
                {editDoctor.availableTime.map((slot, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="label text-sm">Day</label>
                      <select
                        className="input"
                        value={slot.day}
                        onChange={(e) => updateTimeSlot(index, 'day', e.target.value)}
                      >
                        {daysOfWeek.map(day => (
                          <option key={day} value={day}>{day}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="label text-sm">Start Time</label>
                      <input
                        type="time"
                        className="input"
                        value={slot.startTime}
                        onChange={(e) => updateTimeSlot(index, 'startTime', e.target.value)}
                      />
                    </div>
                    
                    <div className="flex items-end gap-2">
                      <div className="flex-1">
                        <label className="label text-sm">End Time</label>
                        <input
                          type="time"
                          className="input"
                          value={slot.endTime}
                          onChange={(e) => updateTimeSlot(index, 'endTime', e.target.value)}
                        />
                      </div>
                      {editDoctor.availableTime.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeAvailableTimeSlot(index)}
                          className="p-2 text-red-500 hover:text-red-700"
                        >
                          <FaTrash />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="btn btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary flex-1"
                >
                  Update Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Doctor Modal */}
      {showViewModal && selectedDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-xl font-semibold">Doctor Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes />
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="col-span-1 flex flex-col items-center">
                  <img
                    src={`https://ui-avatars.com/api/?name=${selectedDoctor.name}&background=0ea5e9&color=fff&size=150`}
                    alt={selectedDoctor.name}
                    className="w-32 h-32 rounded-full mb-4"
                  />
                  <h2 className="text-2xl font-bold">Dr. {selectedDoctor.name}</h2>
                  <span className={`badge ${getStatusColor(selectedDoctor.isActive)} mt-2`}>
                    {selectedDoctor.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                
                <div className="col-span-2 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Email</label>
                      <div className="input bg-gray-50">{selectedDoctor.email}</div>
                    </div>
                    
                    <div>
                      <label className="label">Phone</label>
                      <div className="input bg-gray-50">{selectedDoctor.phone || 'N/A'}</div>
                    </div>
                    
                    <div>
                      <label className="label">Specialization</label>
                      <div className="input bg-gray-50">{selectedDoctor.specialization || 'N/A'}</div>
                    </div>
                    
                    <div>
                      <label className="label">Doctor ID</label>
                      <div className="input bg-gray-50">{selectedDoctor._id}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mb-8">
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <FaCalendarAlt /> Available Time
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {selectedDoctor.availableTime?.map((slot, index) => (
                    <div key={index} className="bg-blue-50 p-3 rounded-lg">
                      <div className="font-medium">{slot.day}</div>
                      <div className="text-sm text-gray-600">
                        {slot.startTime} - {slot.endTime}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <FaUserInjured /> Recent Appointments
                </h4>
                {loadingAppointments ? (
                  <div className="text-center py-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-admin-blue mx-auto"></div>
                  </div>
                ) : doctorAppointments.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 px-3 text-sm font-medium">Patient</th>
                          <th className="text-left py-2 px-3 text-sm font-medium">Date</th>
                          <th className="text-left py-2 px-3 text-sm font-medium">Time</th>
                          <th className="text-left py-2 px-3 text-sm font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {doctorAppointments.slice(0, 5).map((appointment) => (
                          <tr key={appointment._id} className="border-b hover:bg-gray-50">
                            <td className="py-2 px-3">
                              <div className="flex items-center gap-2">
                                <FaUserInjured className="text-gray-400" />
                                <span>{appointment.patientId?.name}</span>
                              </div>
                            </td>
                            <td className="py-2 px-3">{new Date(appointment.date).toLocaleDateString()}</td>
                            <td className="py-2 px-3">{appointment.time}</td>
                            <td className="py-2 px-3">
                              <span className={`badge ${
                                appointment.status === 'approved' ? 'badge-success' :
                                appointment.status === 'pending' ? 'badge-warning' :
                                appointment.status === 'cancelled' ? 'badge-error' :
                                'badge-info'
                              }`}>
                                {appointment.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-6 text-gray-500">
                    <FaClock className="text-3xl mx-auto mb-2" />
                    <p>No appointments found for this doctor</p>
                  </div>
                )}
              </div>
              
              <div className="flex gap-4 pt-6">
                <button
                  onClick={() => setShowViewModal(false)}
                  className="btn btn-secondary flex-1"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowViewModal(false);
                    handleEditDoctor(selectedDoctor);
                  }}
                  className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <FaEdit /> Edit Doctor
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Doctors;