import { useState, useEffect } from 'react';
import { X, TrendingDown, TrendingUp, AlertTriangle, Check } from 'lucide-react';
import { notificationStorage } from '../utils/storage';

function NotificationPanel({ isOpen, onClose, darkMode }) {
  const [notifications, setNotifications] = useState([]);

  // Load notifications from localStorage
  useEffect(() => {
    const storedNotifications = notificationStorage.getAll();
    setNotifications(storedNotifications);
  }, [isOpen]); // Reload when panel opens

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    notificationStorage.markAsRead(id);
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    notificationStorage.markAllAsRead();
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    notificationStorage.delete(id);
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (notification) => {
    if (notification.type === 'transaction') {
      if (notification.category === 'income') {
        return <TrendingUp className="w-5 h-5 text-green-500" />;
      }
      return <TrendingDown className="w-5 h-5 text-red-500" />;
    }
    
    if (notification.type === 'budget') {
      if (notification.severity === 'danger') {
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      }
      if (notification.severity === 'warning') {
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      }
      return <Check className="w-5 h-5 text-green-500" />;
    }
  };

  const getBgColor = (notification) => {
    if (!notification.read) {
      return darkMode ? 'bg-gray-700' : 'bg-blue-50';
    }
    return darkMode ? 'bg-gray-800' : 'bg-white';
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-30 z-50"
        onClick={onClose}
      ></div>

      {/* Notification Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-96 ${
          darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
        } border-l shadow-2xl z-50 transform transition-transform duration-300 ease-in-out overflow-hidden flex flex-col`}
      >
        {/* Header */}
        <div className={`p-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center justify-between`}>
          <div>
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Notifications
            </h2>
            {unreadCount > 0 && (
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {unreadCount} unread notification{unreadCount > 1 ? 's' : ''}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition duration-200 ${
              darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mark all as read button */}
        {unreadCount > 0 && (
          <div className={`px-4 py-2 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <button
              onClick={markAllAsRead}
              className={`text-sm font-medium ${
                darkMode ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'
              }`}
            >
              Mark all as read
            </button>
          </div>
        )}

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto">
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b transition-colors duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-100 hover:bg-gray-50'
                } ${getBgColor(notification)}`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {getIcon(notification)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0 mt-1"></span>
                      )}
                    </div>
                    
                    <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        {notification.time}
                      </span>
                      
                      <div className="flex gap-2">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className={`text-xs font-medium ${
                              darkMode ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'
                            }`}
                          >
                            Mark as read
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className={`text-xs font-medium ${
                            darkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'
                          }`}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center p-8">
              <Check className={`w-16 h-16 mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
              <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                No notifications
              </h3>
              <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                You're all caught up!
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default NotificationPanel;
