import React, { useState, useEffect } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit, FaSave, FaLock } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [changePassword, setChangePassword] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || ''
      });
    }
  }, [user]);

  const handleSave = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.put('http://localhost:5000/api/users/profile', formData, config);
      toast.success('Profile updated successfully');
      setEditing(false);
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    if (changePassword.newPassword !== changePassword.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.put('http://localhost:5000/api/users/change-password', {
        currentPassword: changePassword.currentPassword,
        newPassword: changePassword.newPassword
      }, config);

      toast.success('Password changed successfully');
      setChangePassword({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-2">Manage your personal information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Information */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
                <button
                  onClick={() => editing ? handleSave() : setEditing(true)}
                  className="btn btn-primary flex items-center gap-2"
                  disabled={loading}
                >
                  {editing ? (
                    <>
                      {loading ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      ) : (
                        <FaSave />
                      )}
                      Save Changes
                    </>
                  ) : (
                    <>
                      <FaEdit />
                      Edit Profile
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label flex items-center gap-2">
                    <FaUser className="text-gray-400" />
                    Full Name
                  </label>
                  {editing ? (
                    <input
                      type="text"
                      className="input"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 border border-transparent">{user?.name}</p>
                  )}
                </div>

                <div>
                  <label className="label flex items-center gap-2">
                    <FaEnvelope className="text-gray-400" />
                    Email Address
                  </label>
                  {editing ? (
                    <input
                      type="email"
                      className="input"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 border border-transparent">{user?.email}</p>
                  )}
                </div>

                <div>
                  <label className="label flex items-center gap-2">
                    <FaPhone className="text-gray-400" />
                    Phone Number
                  </label>
                  {editing ? (
                    <input
                      type="tel"
                      className="input"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+252 61 123 4567"
                    />
                  ) : (
                    <p className="p-2 border border-transparent">
                      {user?.phone || 'Not provided'}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="label flex items-center gap-2">
                    <FaMapMarkerAlt className="text-gray-400" />
                    Address
                  </label>
                  {editing ? (
                    <textarea
                      className="input min-h-[100px]"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      placeholder="Your address..."
                    />
                  ) : (
                    <p className="p-2 border border-transparent">
                      {user?.address || 'Not provided'}
                    </p>
                  )}
                </div>
              </div>

              {/* Patient ID */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <label className="label">Patient ID</label>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <span className="font-mono font-bold">{user?._id?.slice(-8) || 'N/A'}</span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Use this ID for all hospital-related communications
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Medical Information (Placeholder) */}
          <div className="bg-white rounded-xl shadow mt-8">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Medical Information</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Blood Type</label>
                  <p className="p-2 border border-transparent">O+</p>
                </div>
                <div>
                  <label className="label">Allergies</label>
                  <p className="p-2 border border-transparent">None known</p>
                </div>
                <div>
                  <label className="label">Chronic Conditions</label>
                  <p className="p-2 border border-transparent">None</p>
                </div>
                <div>
                  <label className="label">Current Medications</label>
                  <p className="p-2 border border-transparent">None</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Picture */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex flex-col items-center">
              <img
                src={`https://ui-avatars.com/api/?name=${user?.name}&background=0ea5e9&color=fff&size=200`}
                alt={user?.name}
                className="w-32 h-32 rounded-full border-4 border-blue-50 mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900">{user?.name}</h3>
              <p className="text-gray-500">Patient</p>
              <div className="mt-4">
                <button className="btn btn-secondary w-full">Change Photo</button>
              </div>
            </div>
          </div>

          {/* Change Password */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-2 mb-4">
              <FaLock className="text-gray-400" />
              <h3 className="text-lg font-semibold text-gray-900">Change Password</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="label">Current Password</label>
                <input
                  type="password"
                  className="input"
                  value={changePassword.currentPassword}
                  onChange={(e) => setChangePassword({...changePassword, currentPassword: e.target.value})}
                />
              </div>
              <div>
                <label className="label">New Password</label>
                <input
                  type="password"
                  className="input"
                  value={changePassword.newPassword}
                  onChange={(e) => setChangePassword({...changePassword, newPassword: e.target.value})}
                />
              </div>
              <div>
                <label className="label">Confirm New Password</label>
                <input
                  type="password"
                  className="input"
                  value={changePassword.confirmPassword}
                  onChange={(e) => setChangePassword({...changePassword, confirmPassword: e.target.value})}
                />
              </div>
              <button
                onClick={handlePasswordChange}
                disabled={loading || !changePassword.currentPassword || !changePassword.newPassword}
                className="w-full btn btn-primary"
              >
                {loading ? 'Changing...' : 'Change Password'}
              </button>
            </div>
          </div>

          {/* Account Status */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Account Created:</span>
                <span className="font-medium">March 15, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="badge bg-green-100 text-green-800">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Login:</span>
                <span className="font-medium">Today, 10:30 AM</span>
              </div>
            </div>
          </div>

     
        </div>
      </div>
    </div>
  );
};

export default Profile;