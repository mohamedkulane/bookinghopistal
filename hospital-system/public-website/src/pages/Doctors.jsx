import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaCalendarAlt, FaStar, FaPhone, FaEnvelope } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('all');

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      console.log('Fetching doctors...');
      const response = await axios.get('http://localhost:5000/api/doctors');
      console.log('API Response:', response);
      console.log('Response data:', response.data);
      
      if (Array.isArray(response.data)) {
        setDoctors(response.data);
      } else if (response.data && Array.isArray(response.data.doctors)) {
        setDoctors(response.data.doctors);
      } else if (response.data && response.data.data) {
        setDoctors(Array.isArray(response.data.data) ? response.data.data : []);
      } else {
        console.warn('Unexpected response format:', response.data);
        setDoctors([]);
      }
      
    } catch (error) {
      console.error('Error fetching doctors:', error);
      toast.error('Failed to load doctors');
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  // Map specializations to their corresponding images
  const getSpecializationImage = (specialization) => {
    const imageMap = {
      'Cardiology': '/cardio.jpg',
      'Dermatology': '/derta.jpg',
      'Neurology': '/neuro.jpg',
      'Orthopedics': '/Orthopedics.jpg',
      'Pediatrics': '/Pediatrics.jpg',
      'Gynecology': '/Gynecology.jpg',
      'General Medicine': '/General Medicine.jpg',
      'Dentistry': '/Dentistry.jpg',
      'Psychiatry': '/psychiatry.jpg'
    };
    
    return imageMap[specialization] || `https://ui-avatars.com/api/?name=${specialization}&background=0ea5e9&color=fff&size=128`;
  };

  const specializations = [
    'All Specializations',
    'Cardiology',
    'Dermatology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Gynecology',
    'General Medicine',
    'Dentistry',
    'Psychiatry'
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = selectedSpecialization === 'all' || 
                                 doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpecialization;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Medical Team
          </h1>
          <p className="text-gray-600 text-lg">
            Book appointments with qualified healthcare professionals
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 bg-white rounded-xl shadow p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search doctors by name or specialization..."
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="w-full md:w-64">
              <div className="relative">
                <select
                  className="w-full appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={selectedSpecialization}
                  onChange={(e) => setSelectedSpecialization(e.target.value)}
                >
                  {specializations.map(spec => (
                    <option key={spec} value={spec === 'All Specializations' ? 'all' : spec}>
                      {spec}
                    </option>
                  ))}
                </select>
                <FaFilter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-hospital-blue"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map((doctor) => (
                <div
                  key={doctor._id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <img
                        src={getSpecializationImage(doctor.specialization)}
                        alt={doctor.specialization}
                        className="w-20 h-20 rounded-full object-cover border-4 border-blue-50"
                        onError={(e) => {
                          // Fallback to avatar if image fails to load
                          e.target.onerror = null;
                          e.target.src = `https://ui-avatars.com/api/?name=${doctor.name}&background=0ea5e9&color=fff&size=128`;
                        }}
                      />
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Dr. {doctor.name}</h3>
                        <p className="text-hospital-blue font-semibold">{doctor.specialization}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <FaStar className="text-yellow-400" />
                          <span className="font-semibold">4.8</span>
                          <span className="text-gray-500 text-sm">(Expert)</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      {doctor.phone && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaPhone className="text-gray-400" />
                          <span>{doctor.phone}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-gray-600">
                        <FaEnvelope className="text-gray-400" />
                        <span>{doctor.email}</span>
                      </div>
                    </div>

                    <a
                      href="/register"
                      className="w-full btn btn-primary flex items-center justify-center gap-2"
                    >
                      <FaCalendarAlt />
                      Book Appointment
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {filteredDoctors.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">👨‍⚕️</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No doctors found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search criteria
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Doctors;