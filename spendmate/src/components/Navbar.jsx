import { useState } from 'react';
import { Menu, Sun, Moon, Bell, Search } from 'lucide-react';
import NotificationPanel from './NotificationPanel';

function Navbar({ onMenuClick, darkMode, onToggleDarkMode, onMenuButtonHover }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = 3; // This would come from your notification state

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };
  return (
    <nav className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-700'} border-b shadow-lg sticky top-0 z-40`}>
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: Menu Button (Mobile Only) and Search Bar */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                console.log('Menu button clicked');
                onMenuClick();
              }}
              onMouseEnter={() => onMenuButtonHover && onMenuButtonHover(true)}
              onMouseLeave={() => onMenuButtonHover && onMenuButtonHover(false)}
              className={`lg:hidden p-2 rounded-lg transition duration-200 ${
                darkMode 
                  ? 'hover:bg-gray-700 text-gray-300' 
                  : 'hover:bg-white/20 text-white'
              }`}
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            {/* Search Bar */}
            <div className="hidden md:flex items-center">
              <div className="relative">
                <Search className={`absolute left-3 top-2.5 w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-emerald-600'}`} />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  className={`pl-10 pr-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-white ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400' 
                      : 'bg-white/90 border-white/50 text-gray-800 placeholder-gray-600'
                  }`}
                  style={{ width: '300px' }}
                />
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <button
              onClick={toggleNotifications}
              className={`p-2 rounded-lg transition duration-200 relative ${
                darkMode 
                  ? 'hover:bg-gray-700 text-gray-300' 
                  : 'hover:bg-white/20 text-white'
              }`}
              aria-label="Notifications"
            >
              <Bell className="w-6 h-6" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center">
                  <span className="absolute w-5 h-5 bg-yellow-400 rounded-full animate-ping opacity-75"></span>
                  <span className="relative w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-emerald-900 text-xs font-bold">{unreadCount}</span>
                  </span>
                </span>
              )}
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className={`p-2 rounded-lg transition duration-200 ${
                darkMode 
                  ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? (
                <Sun className="w-6 h-6" />
              ) : (
                <Moon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Notification Panel */}
      <NotificationPanel 
        isOpen={showNotifications} 
        onClose={() => setShowNotifications(false)}
        darkMode={darkMode}
      />
    </nav>
  );
}

export default Navbar;
