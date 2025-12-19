import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaStethoscope, FaClock, FaUserMd, FaAmbulance, FaArrowRight } from 'react-icons/fa';
import axios from 'axios';

const Home = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/users/doctors');
      setDoctors(response.data.slice(0, 4));
    } catch (error) {
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <FaClock className="text-3xl text-hospital-blue" />,
      title: "24/7 Emergency",
      description: "Round-the-clock emergency services"
    },
    {
      icon: <FaUserMd className="text-3xl text-hospital-green" />,
      title: "Expert Doctors",
      description: "Qualified and experienced specialists"
    },
    {
      icon: <FaStethoscope className="text-3xl text-hospital-teal" />,
      title: "Modern Equipment",
      description: "State-of-the-art medical technology"
    },
    {
      icon: <FaAmbulance className="text-3xl text-hospital-blue" />,
      title: "Ambulance Service",
      description: "Fast emergency response"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-hospital-blue to-blue-600 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Quality Healthcare <br />
              <span className="text-blue-200">When You Need It Most</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Book appointments with Somalia's top doctors instantly. 
              Your health is our highest priority.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/register" 
                className="btn bg-white text-hospital-blue hover:bg-blue-50 px-8 py-3 text-lg font-semibold rounded-lg"
              >
                Book Appointment
              </Link>
              <Link 
                to="/doctors" 
                className="btn border-2 border-white text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold rounded-lg"
              >
                Our Doctors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Why Choose MediCare?
            </h2>
            <p className="text-gray-600 text-lg">
              We combine modern technology with compassionate care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card hover:shadow-xl transition-shadow duration-300 text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-50 rounded-full">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our Expert Doctors
              </h2>
              <p className="text-gray-600 mt-2">Meet our experienced medical team</p>
            </div>
            <Link to="/doctors" className="btn btn-primary">
              View All Doctors
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-hospital-blue"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {doctors.map((doctor) => (
                <div key={doctor._id} className="card text-center">
                  <img
                    src={`https://ui-avatars.com/api/?name=${doctor.name}&background=0ea5e9&color=fff&size=128`}
                    alt={doctor.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4"
                  />
                  <h3 className="text-lg font-semibold">Dr. {doctor.name}</h3>
                  <p className="text-hospital-blue font-medium">{doctor.specialization}</p>
                  <p className="text-gray-600 text-sm mt-2">Available Today</p>
                  <Link 
                    to="/register" 
                    className="btn btn-primary mt-4 w-full"
                  >
                    Book Now
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hospital-blue text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Take Care of Your Health?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join thousands of satisfied patients who trust us with their healthcare needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register" 
              className="btn bg-white text-hospital-blue hover:bg-blue-50 px-10 py-4 text-lg font-semibold rounded-lg inline-flex items-center justify-center gap-2"
            >
              Create Free Account
              <FaArrowRight />
            </Link>
            <Link 
              to="/doctors" 
              className="btn border-2 border-white text-white hover:bg-white/10 px-10 py-4 text-lg font-semibold rounded-lg"
            >
              Find a Doctor
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <div className="bg-red-600 text-white py-4">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <FaAmbulance className="text-2xl" />
            <span className="text-lg font-semibold">Emergency? Call Now:</span>
            <a href="tel:+252611234567" className="text-2xl font-bold hover:text-red-200">
              +252 61 123 4567
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;