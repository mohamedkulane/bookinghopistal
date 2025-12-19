import React, { useState, useEffect } from 'react'
import { 
  User, Mail, Phone, MapPin, Briefcase, Award, Calendar, 
  Save, Upload, Camera, Edit2, Check, X 
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { authService } from '../services/authService'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { toast } from 'react-toastify'

const Profile = () => {
  const { user, updateUser } = useAuth()
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [editingField, setEditingField] = useState(null)
  const [tempValue, setTempValue] = useState('')
  const [profileImage, setProfileImage] = useState(null)
  const [previewImage, setPreviewImage] = useState(null)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    qualification: '',
    experience: '',
    consultationFee: '',
    address: '',
    bio: '',
    hospital: ''
  })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        specialization: user.specialization || '',
        qualification: user.qualification || '',
        experience: user.experience || '',
        consultationFee: user.consultationFee || '',
        address: user.address || '',
        bio: user.bio || '',
        hospital: user.hospital || ''
      })
      
      if (user.profileImage) {
        setPreviewImage(user.profileImage)
      }
    }
  }, [user])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const startEditing = (field, value) => {
    setEditingField(field)
    setTempValue(value)
  }

  const saveEdit = (field) => {
    setFormData(prev => ({ ...prev, [field]: tempValue }))
    setEditingField(null)
  }

  const cancelEdit = () => {
    setEditingField(null)
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Image size should be less than 5MB')
        return
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file')
        return
      }

      setProfileImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveProfile = async () => {
    setSaving(true)
    try {
      // Prepare form data for image upload
      const data = new FormData()
      Object.keys(formData).forEach(key => {
        data.append(key, formData[key])
      })
      
      if (profileImage) {
        data.append('profileImage', profileImage)
      }

      // TODO: Replace with actual API call
      // const response = await authService.updateProfile(data)
      await new Promise(resolve => setTimeout(resolve, 1500)) // Simulate API call
      
      // Update local user data
      const updatedUser = { ...user, ...formData }
      if (previewImage && previewImage.startsWith('data:')) {
        updatedUser.profileImage = previewImage
      }
      
      updateUser(updatedUser)
      toast.success('Profile updated successfully!')
      
    } catch (error) {
      toast.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const ProfileField = ({ icon, label, value, fieldName, type = 'text', editable = true }) => {
    const isEditing = editingField === fieldName

    return (
      <div className="flex items-start gap-4 p-4 border-b">
        <div className="p-3 bg-gray-100 rounded-lg">
          {icon}
        </div>
        
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-500 mb-1">
            {label}
          </label>
          
          {isEditing ? (
            <div className="flex items-center gap-2">
              <input
                type={type}
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <button
                onClick={() => saveEdit(fieldName)}
                className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                <Check className="h-4 w-4" />
              </button>
              <button
                onClick={cancelEdit}
                className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <p className="font-medium">
                {value || 'Not provided'}
              </p>
              
              {editable && fieldName !== 'email' && (
                <button
                  onClick={() => startEditing(fieldName, value)}
                  className="p-1 text-blue-600 hover:bg-blue-50 rounded-lg"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Profile Settings</h1>
        <p className="text-gray-500">Manage your professional profile information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Image & Basic Info */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-6">
            {/* Profile Image */}
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <div className="h-48 w-48 rounded-full overflow-hidden border-4 border-white shadow-lg mx-auto">
                  {previewImage ? (
                    <img 
                      src={previewImage} 
                      alt="Profile" 
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                      <User className="h-20 w-20 text-white" />
                    </div>
                  )}
                </div>
                
                <label className="absolute bottom-2 right-6 bg-blue-600 text-white p-2 rounded-full shadow-lg cursor-pointer hover:bg-blue-700">
                  <Camera className="h-5 w-5" />
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
              
              <h2 className="text-xl font-bold mt-4">Dr. {formData.name}</h2>
              <p className="text-gray-600">{formData.specialization}</p>
              <div className="mt-2 inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                <Check className="h-4 w-4" />
                Verified Doctor
              </div>
            </div>

            {/* Quick Stats */}
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Consultation Fee</p>
                    <p className="text-xl font-bold">${formData.consultationFee || '0'}</p>
                  </div>
                  <Briefcase className="h-8 w-8 text-blue-600" />
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Experience</p>
                    <p className="text-xl font-bold">{formData.experience || '0'} years</p>
                  </div>
                  <Award className="h-8 w-8 text-green-600" />
                </div>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Member Since</p>
                    <p className="text-xl font-bold">
                      {user?.createdAt ? new Date(user.createdAt).getFullYear() : '2024'}
                    </p>
                  </div>
                  <Calendar className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </div>

            {/* Availability Status */}
            <div className="mt-6">
              <h3 className="font-semibold mb-3">Availability Status</h3>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-medium">Available Today</span>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-800">
                  Edit Schedule
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Editable Fields */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            {/* Personal Information */}
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
              <div className="space-y-2">
                <ProfileField
                  icon={<User className="h-5 w-5 text-gray-600" />}
                  label="Full Name"
                  value={formData.name}
                  fieldName="name"
                />
                
                <ProfileField
                  icon={<Mail className="h-5 w-5 text-gray-600" />}
                  label="Email Address"
                  value={formData.email}
                  fieldName="email"
                  editable={false}
                />
                
                <ProfileField
                  icon={<Phone className="h-5 w-5 text-gray-600" />}
                  label="Phone Number"
                  value={formData.phone}
                  fieldName="phone"
                  type="tel"
                />
                
                <ProfileField
                  icon={<MapPin className="h-5 w-5 text-gray-600" />}
                  label="Address"
                  value={formData.address}
                  fieldName="address"
                />
              </div>
            </div>

            {/* Professional Information */}
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold mb-4">Professional Information</h2>
              <div className="space-y-2">
                <ProfileField
                  icon={<Briefcase className="h-5 w-5 text-gray-600" />}
                  label="Specialization"
                  value={formData.specialization}
                  fieldName="specialization"
                />
                
                <ProfileField
                  icon={<Award className="h-5 w-5 text-gray-600" />}
                  label="Qualification"
                  value={formData.qualification}
                  fieldName="qualification"
                />
                
                <ProfileField
                  icon={<Award className="h-5 w-5 text-gray-600" />}
                  label="Years of Experience"
                  value={formData.experience}
                  fieldName="experience"
                  type="number"
                />
                
                <ProfileField
                  icon={<Briefcase className="h-5 w-5 text-gray-600" />}
                  label="Consultation Fee ($)"
                  value={formData.consultationFee}
                  fieldName="consultationFee"
                  type="number"
                />
                
                <ProfileField
                  icon={<Briefcase className="h-5 w-5 text-gray-600" />}
                  label="Hospital/Clinic"
                  value={formData.hospital}
                  fieldName="hospital"
                />
              </div>
            </div>

            {/* Bio */}
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">Professional Bio</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    About You
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Tell patients about your expertise, experience, and approach to healthcare..."
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.bio.length}/1000 characters
                  </p>
                </div>

                {/* Services */}
                <div>
                  <h3 className="font-semibold mb-3">Services Offered</h3>
                  <div className="flex flex-wrap gap-2">
                    {['General Consultation', 'Follow-up Visits', 'Telemedicine', 'Emergency Care', 'Health Checkup'].map(service => (
                      <span key={service} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        {service}
                      </span>
                    ))}
                    <button className="px-3 py-1 border border-dashed border-gray-300 text-gray-500 rounded-full text-sm hover:border-gray-400">
                      + Add Service
                    </button>
                  </div>
                </div>

                {/* Education & Experience (simplified) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Education</h3>
                    <textarea
                      placeholder="Add your educational background..."
                      className="w-full border rounded-lg px-3 py-2 text-sm"
                      rows={3}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Certifications</h3>
                    <textarea
                      placeholder="Add your certifications..."
                      className="w-full border rounded-lg px-3 py-2 text-sm"
                      rows={3}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSaveProfile}
              disabled={saving}
              className="flex items-center gap-3 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-5 w-5" />
                  Save Profile Changes
                </>
              )}
            </button>
          </div>

          {/* Account Settings */}
          <div className="mt-8 bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Account Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">Change Password</p>
                  <p className="text-sm text-gray-500">Update your account password</p>
                </div>
                <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
                  Change
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-gray-500">Manage email preferences</p>
                </div>
                <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
                  Manage
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium text-red-600">Delete Account</p>
                  <p className="text-sm text-gray-500">Permanently delete your account</p>
                </div>
                <button className="px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile