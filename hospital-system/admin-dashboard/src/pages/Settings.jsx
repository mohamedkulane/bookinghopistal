import React, { useState } from 'react';
import { FaSave, FaCog, FaBell, FaShieldAlt, FaDatabase, FaUserShield, FaCalendarAlt, FaDollarSign } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Settings = () => {
  const [settings, setSettings] = useState({
    hospitalName: 'MediCare Hospital',
    hospitalEmail: 'info@medicare.so',
    hospitalPhone: '+252 61 123 4567',
    hospitalAddress: 'KM4 Airport Road, Mogadishu',
    appointmentDuration: 30,
    workingHoursStart: '08:00',
    workingHoursEnd: '20:00',
    notifyOnNewAppointment: true,
    notifyOnCancellation: true,
    smsNotifications: true,
    emailNotifications: true,
    currency: 'USD',
    consultationFee: 50,
    followupFee: 30,
    emergencyFee: 100
  });

  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    setTimeout(() => {
      toast.success('Settings saved successfully');
      setSaving(false);
    }, 1000);
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-600 mt-2">Configure system preferences and hospital information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Settings Categories */}
        <div className="lg:col-span-1 space-y-4">
          <div className="card">
            <h3 className="font-semibold text-lg mb-4">Settings Categories</h3>
            <div className="space-y-2">
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center gap-3">
                <FaCog className="text-blue-600" />
                <span>General Settings</span>
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center gap-3">
                <FaBell className="text-green-600" />
                <span>Notifications</span>
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center gap-3">
                <FaShieldAlt className="text-red-600" />
                <span>Security</span>
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center gap-3">
                <FaDatabase className="text-purple-600" />
                <span>Database</span>
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center gap-3">
                <FaUserShield className="text-yellow-600" />
                <span>User Management</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Settings Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hospital Information */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Hospital Information</h3>
              <FaCog className="text-gray-400" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="label">Hospital Name</label>
                <input
                  type="text"
                  className="input"
                  value={settings.hospitalName}
                  onChange={(e) => setSettings({...settings, hospitalName: e.target.value})}
                />
              </div>
              
              <div>
                <label className="label">Hospital Email</label>
                <input
                  type="email"
                  className="input"
                  value={settings.hospitalEmail}
                  onChange={(e) => setSettings({...settings, hospitalEmail: e.target.value})}
                />
              </div>
              
              <div>
                <label className="label">Hospital Phone</label>
                <input
                  type="tel"
                  className="input"
                  value={settings.hospitalPhone}
                  onChange={(e) => setSettings({...settings, hospitalPhone: e.target.value})}
                />
              </div>
              
              <div>
                <label className="label">Hospital Address</label>
                <input
                  type="text"
                  className="input"
                  value={settings.hospitalAddress}
                  onChange={(e) => setSettings({...settings, hospitalAddress: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Appointment Settings */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Appointment Settings</h3>
              <FaCalendarAlt className="text-gray-400" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="label">Appointment Duration (minutes)</label>
                <select
                  className="input"
                  value={settings.appointmentDuration}
                  onChange={(e) => setSettings({...settings, appointmentDuration: parseInt(e.target.value)})}
                >
                  <option value={15}>15 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={45}>45 minutes</option>
                  <option value={60}>60 minutes</option>
                </select>
              </div>
              
              <div>
                <label className="label">Working Hours Start</label>
                <input
                  type="time"
                  className="input"
                  value={settings.workingHoursStart}
                  onChange={(e) => setSettings({...settings, workingHoursStart: e.target.value})}
                />
              </div>
              
              <div>
                <label className="label">Working Hours End</label>
                <input
                  type="time"
                  className="input"
                  value={settings.workingHoursEnd}
                  onChange={(e) => setSettings({...settings, workingHoursEnd: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Fee Settings */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Fee Settings</h3>
              <FaDollarSign className="text-gray-400" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="label">Currency</label>
                <select
                  className="input"
                  value={settings.currency}
                  onChange={(e) => setSettings({...settings, currency: e.target.value})}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="SOS">SOS (S)</option>
                </select>
              </div>
              
              <div>
                <label className="label">Consultation Fee</label>
                <input
                  type="number"
                  className="input"
                  value={settings.consultationFee}
                  onChange={(e) => setSettings({...settings, consultationFee: parseInt(e.target.value)})}
                  min="0"
                />
              </div>
              
              <div>
                <label className="label">Follow-up Fee</label>
                <input
                  type="number"
                  className="input"
                  value={settings.followupFee}
                  onChange={(e) => setSettings({...settings, followupFee: parseInt(e.target.value)})}
                  min="0"
                />
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Notification Settings</h3>
              <FaBell className="text-gray-400" />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notify on New Appointment</p>
                  <p className="text-sm text-gray-500">Send notification when new appointment is booked</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings.notifyOnNewAppointment}
                    onChange={(e) => setSettings({...settings, notifyOnNewAppointment: e.target.checked})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notify on Cancellation</p>
                  <p className="text-sm text-gray-500">Send notification when appointment is cancelled</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings.notifyOnCancellation}
                    onChange={(e) => setSettings({...settings, notifyOnCancellation: e.target.checked})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">SMS Notifications</p>
                  <p className="text-sm text-gray-500">Send SMS notifications to patients</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings.smsNotifications}
                    onChange={(e) => setSettings({...settings, smsNotifications: e.target.checked})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-4">
            <button className="btn btn-secondary">Reset to Default</button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn btn-primary flex items-center gap-2"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  <FaSave />
                  Save Settings
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;