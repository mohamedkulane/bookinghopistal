import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully! We\'ll contact you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setLoading(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <FaPhone className="text-2xl text-blue-600" />,
      title: "Emergency & General",
      details: ["+252 61 123 4567", "+252 61 987 6543"],
      description: "24/7 emergency line"
    },
    {
      icon: <FaEnvelope className="text-2xl text-green-600" />,
      title: "Email Address",
      details: ["info@medicare.so", "support@medicare.so"],
      description: "We respond within 24 hours"
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl text-red-600" />,
      title: "Location",
      details: ["KM4 Airport Road", "Mogadishu, Somalia"],
      description: "Main branch"
    },
    {
      icon: <FaClock className="text-2xl text-purple-600" />,
      title: "Working Hours",
      details: ["Mon - Fri: 8:00 AM - 10:00 PM", "Sat - Sun: 9:00 AM - 8:00 PM"],
      description: "Emergency services available 24/7"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Get in touch with our team. We're here to help you with all your healthcare needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="card hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600">{detail}</p>
                    ))}
                    <p className="text-sm text-gray-500 mt-2">{info.description}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Emergency Banner */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <h3 className="font-bold text-red-700 mb-2">🚨 Emergency Contact</h3>
              <p className="text-red-600 mb-3">
                For life-threatening emergencies, call immediately:
              </p>
              <a 
                href="tel:+252611234567" 
                className="text-2xl font-bold text-red-700 hover:text-red-800 block text-center"
              >
                +252 61 123 4567
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="label">Your Name</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="label">Email Address</label>
                    <input
                      type="email"
                      className="input"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Subject</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="How can we help you?"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    required
                  />
                </div>

                <div>
                  <label className="label">Message</label>
                  <textarea
                    className="input min-h-[200px]"
                    placeholder="Your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn btn-primary py-3 text-lg font-semibold flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FaPaperPlane />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="card mt-8">
              <h3 className="text-xl font-semibold mb-4">Find Us Here</h3>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <FaMapMarkerAlt className="text-4xl mx-auto mb-3 text-red-500" />
                  <p className="font-semibold">MediCare Hospital</p>
                  <p>KM4 Airport Road, Mogadishu</p>
                  <p className="text-sm mt-2">(Map integration available)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;