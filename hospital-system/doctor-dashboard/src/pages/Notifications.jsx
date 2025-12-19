import React, { useState, useEffect } from 'react'
import { 
  Bell, BellOff, CheckCircle, XCircle, Calendar, Clock, 
  User, MessageSquare, Trash2, CheckCheck, Filter, 
  BellRing, AlertCircle, Info, ArrowRight, RefreshCw
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { notificationService } from '../services/notificationService'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'
import { toast } from 'react-toastify'

const Notifications = () => {
  const [notifications, setNotifications] = useState([])
  const [filter, setFilter] = useState('all') // all, unread, read
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    fetchNotifications()
    fetchUnreadCount()
  }, [filter])

  const fetchNotifications = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Build query params based on filter
      const params = {}
      if (filter === 'unread') {
        params.unreadOnly = true
      } else if (filter === 'read') {
        params.readOnly = true
      }

      // Fetch notifications from API
      const response = await notificationService.getNotifications(params)
      
      // Handle different response formats
      let notificationsData = []
      if (Array.isArray(response)) {
        notificationsData = response
      } else if (response && response.data) {
        notificationsData = response.data
      } else if (response && response.notifications) {
        notificationsData = response.notifications
      } else {
        // If API returns different structure, adapt it
        notificationsData = response || []
      }

      // Ensure each notification has required fields
      const formattedNotifications = notificationsData.map(notification => ({
        id: notification._id || notification.id,
        title: notification.title || 'Notification',
        message: notification.message || '',
        type: notification.type || 'system',
        isRead: notification.isRead || false,
        createdAt: new Date(notification.createdAt || notification.created_at || Date.now()),
        data: notification.data || {},
        userId: notification.userId,
        relatedId: notification.relatedId
      }))

      setNotifications(formattedNotifications)
    } catch (error) {
      console.error('Error fetching notifications:', error)
      setError('Failed to load notifications. Please try again.')
      // Fallback to empty array
      setNotifications([])
    } finally {
      setLoading(false)
    }
  }

  const fetchUnreadCount = async () => {
    try {
      const response = await notificationService.getUnreadCount()
      setUnreadCount(response.unreadCount || 0)
    } catch (error) {
      console.error('Error fetching unread count:', error)
      // Calculate from local notifications if API fails
      const unread = notifications.filter(n => !n.isRead).length
      setUnreadCount(unread)
    }
  }

  const markAsRead = async (notificationId) => {
    try {
      await notificationService.markAsRead(notificationId)
      
      // Update local state
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
      )
      
      // Update unread count
      setUnreadCount(prev => Math.max(0, prev - 1))
      
      toast.success('Notification marked as read')
    } catch (error) {
      console.error('Error marking as read:', error)
      toast.error('Failed to mark as read')
      
      // Fallback: Update locally if API fails
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
      )
      setUnreadCount(prev => Math.max(0, prev - 1))
    }
  }

  const markAllAsRead = async () => {
    try {
      await notificationService.markAllAsRead()
      
      // Update all notifications to read
      setNotifications(prev => 
        prev.map(n => ({ ...n, isRead: true }))
      )
      
      // Reset unread count
      setUnreadCount(0)
      
      toast.success('All notifications marked as read')
    } catch (error) {
      console.error('Error marking all as read:', error)
      toast.error('Failed to mark all as read')
      
      // Fallback: Update locally
      setNotifications(prev => 
        prev.map(n => ({ ...n, isRead: true }))
      )
      setUnreadCount(0)
    }
  }

  const deleteNotification = async (notificationId) => {
    try {
      await notificationService.deleteNotification(notificationId)
      
      // Remove from local state
      const notificationToDelete = notifications.find(n => n.id === notificationId)
      const wasUnread = notificationToDelete?.isRead === false
      
      setNotifications(prev => prev.filter(n => n.id !== notificationId))
      
      // Update unread count if needed
      if (wasUnread) {
        setUnreadCount(prev => Math.max(0, prev - 1))
      }
      
      toast.success('Notification deleted')
    } catch (error) {
      console.error('Error deleting notification:', error)
      toast.error('Failed to delete notification')
      
      // Fallback: Delete locally
      const notificationToDelete = notifications.find(n => n.id === notificationId)
      const wasUnread = notificationToDelete?.isRead === false
      
      setNotifications(prev => prev.filter(n => n.id !== notificationId))
      if (wasUnread) {
        setUnreadCount(prev => Math.max(0, prev - 1))
      }
    }
  }

  const clearAllNotifications = async () => {
    try {
      await notificationService.clearAllNotifications()
      
      // Clear all notifications
      setNotifications([])
      setUnreadCount(0)
      setShowDeleteConfirm(false)
      
      toast.success('All notifications cleared')
    } catch (error) {
      console.error('Error clearing notifications:', error)
      toast.error('Failed to clear notifications')
      
      // Fallback: Clear locally
      setNotifications([])
      setUnreadCount(0)
      setShowDeleteConfirm(false)
    }
  }

  const handleNotificationClick = async (notification) => {
    // Mark as read if unread
    if (!notification.isRead) {
      await markAsRead(notification.id)
    }

    // Handle navigation based on notification type and data
    if (notification.type === 'appointment' && notification.data?.appointmentId) {
      window.location.href = `/appointments?id=${notification.data.appointmentId}`
    }
    
    // For other types, you could open a modal or navigate to different pages
    switch (notification.type) {
      case 'reminder':
        // Navigate to schedule or appointments
        window.location.href = '/schedule'
        break
      case 'system':
        // Stay on notifications page or show more details
        break
      default:
        // Do nothing
        break
    }
  }

  const refreshNotifications = () => {
    fetchNotifications()
    fetchUnreadCount()
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'appointment':
        return Calendar
      case 'reminder':
        return Clock
      case 'system':
        return Info
      default:
        return Bell
    }
  }

  const getNotificationColor = (type) => {
    switch (type) {
      case 'appointment':
        return 'bg-blue-100 text-blue-600'
      case 'reminder':
        return 'bg-yellow-100 text-yellow-600'
      case 'system':
        return 'bg-purple-100 text-purple-600'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  const getNotificationActionButtons = (notification) => {
    if (notification.type === 'appointment') {
      return (
        <div className="mt-3 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              // Navigate to appointment approval
              window.location.href = `/appointments?action=approve&id=${notification.data?.appointmentId}`
            }}
            className="px-3 py-1 bg-green-100 text-green-800 rounded-lg text-sm hover:bg-green-200"
          >
            Approve
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              window.location.href = `/appointments?id=${notification.data?.appointmentId}`
            }}
            className="px-3 py-1 border border-blue-600 text-blue-600 rounded-lg text-sm hover:bg-blue-50"
          >
            View Details
          </button>
        </div>
      )
    }
    return null
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-gray-500">
            {unreadCount > 0 
              ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
              : 'All caught up!'
            }
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={refreshNotifications}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            title="Refresh notifications"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-white shadow' : 'hover:bg-gray-200'}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded ${filter === 'unread' ? 'bg-white shadow' : 'hover:bg-gray-200'}`}
            >
              Unread
            </button>
            <button
              onClick={() => setFilter('read')}
              className={`px-4 py-2 rounded ${filter === 'read' ? 'bg-white shadow' : 'hover:bg-gray-200'}`}
            >
              Read
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CheckCheck className="h-4 w-4" />
              Mark All Read
            </button>
            
            <button
              onClick={() => setShowDeleteConfirm(true)}
              disabled={notifications.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="h-4 w-4" />
              Clear All
            </button>
          </div>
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

      {/* Notifications List */}
      <div className="bg-white rounded-lg shadow">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <BellOff className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-500">No notifications</h3>
            <p className="text-gray-400">
              {filter !== 'all' 
                ? `No ${filter} notifications found` 
                : 'You\'re all caught up! No notifications yet.'
              }
            </p>
            {filter !== 'all' && (
              <button
                onClick={() => setFilter('all')}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                View All Notifications
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y">
            {notifications.map(notification => {
              const Icon = getNotificationIcon(notification.type)
              
              return (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                    !notification.isRead ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div className="flex gap-4">
                    {/* Icon */}
                    <div className={`p-3 rounded-full ${getNotificationColor(notification.type)}`}>
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{notification.title}</h3>
                          <p className="text-gray-600 mt-1">{notification.message}</p>
                          
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-sm text-gray-500">
                              {formatDistanceToNow(notification.createdAt, { addSuffix: true })}
                            </span>
                            
                            {!notification.isRead && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                <BellRing className="h-3 w-3" />
                                New
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 ml-4">
                          {!notification.isRead && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                markAsRead(notification.id)
                              }}
                              className="p-1 text-green-600 hover:bg-green-50 rounded-lg"
                              title="Mark as read"
                            >
                              <CheckCircle className="h-5 w-5" />
                            </button>
                          )}
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteNotification(notification.id)
                            }}
                            className="p-1 text-red-600 hover:bg-red-50 rounded-lg"
                            title="Delete"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      {getNotificationActionButtons(notification)}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Notification Settings */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Notification Settings</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium">Appointment Notifications</p>
                <p className="text-sm text-gray-500">Receive alerts for new appointments</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="font-medium">Reminder Notifications</p>
                <p className="text-sm text-gray-500">Receive appointment reminders</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5 text-purple-600" />
              <div>
                <p className="font-medium">System Notifications</p>
                <p className="text-sm text-gray-500">Receive system updates and announcements</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <BellRing className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-gray-500">Receive push notifications on your device</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        <div className="mt-6">
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Save Settings
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">Clear All Notifications</h3>
              <p className="text-gray-600">
                Are you sure you want to clear all {notifications.length} notifications? This action cannot be undone.
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={clearAllNotifications}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Notifications