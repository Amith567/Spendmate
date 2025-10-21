import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, Receipt, FileText, LogOut, User, X } from 'lucide-react';

function Sidebar({ isOpen, onClose, darkMode, onMouseEnter, onMouseLeave }) {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Budget', icon: Wallet, path: '/budget' },
    { name: 'Transactions', icon: Receipt, path: '/transactions' },
    { name: 'Reports', icon: FileText, path: '/reports' }
  ];

  // User data - in a real app, this would come from authentication context
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: null // Set to image URL if available
  };

  // Function to get user initials
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      {/* Overlay - only show on mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={`${
          darkMode ? 'bg-gray-900 border-gray-700' : 'bg-gradient-to-b from-emerald-600 to-teal-700 border-emerald-700'
        } text-white min-h-screen flex flex-col fixed lg:relative top-0 left-0 bottom-0 z-50 transition-all duration-500 ease-in-out border-r-2 shadow-2xl ${
          isOpen 
            ? 'w-64 px-6 py-6 translate-x-0' 
            : 'w-0 lg:w-20 px-0 lg:px-3 py-0 lg:py-6 -translate-x-full lg:translate-x-0'
        }`}
        style={{ 
          overflow: 'hidden'
        }}
      >
        {/* Close button - only show on mobile */}
        <button
          onClick={onClose}
          className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-opacity-20 hover:bg-white transition duration-200"
        >
          <X className="w-6 h-6" />
        </button>

        <div className={`mb-8 transition-all duration-300 flex items-center justify-center`}>
          {isOpen ? (
            <div className="flex items-center gap-2">
              <Wallet className="w-8 h-8" />
              <h1 className="text-2xl font-bold whitespace-nowrap">SpendMate</h1>
            </div>
          ) : (
            <Wallet className="w-8 h-8 hidden lg:block" />
          )}
        </div>

        <nav className={`space-y-2 flex-1 overflow-y-auto overflow-x-hidden`} style={{ scrollbarWidth: 'thin' }}>
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center rounded-lg transition-all duration-200 relative group ${
                  isOpen ? 'gap-3 px-4 py-3' : 'justify-center p-3 lg:p-3'
                } ${
                  isActive
                    ? darkMode ? 'bg-gray-800 text-white' : 'bg-emerald-700/50 text-white shadow-lg'
                    : darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-emerald-50 hover:bg-emerald-700/30'
                }`
              }
            >
              <item.icon className="w-6 h-6 flex-shrink-0" />
              {isOpen && <span className="font-medium whitespace-nowrap">{item.name}</span>}
              
              {/* Tooltip for icon-only mode */}
              {!isOpen && (
                <span className={`hidden lg:block absolute left-full ml-6 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 shadow-lg ${
                  darkMode ? 'bg-gray-700 text-white' : 'bg-emerald-700 text-white'
                }`}>
                  {item.name}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User Profile Section */}
        <div className={`mt-auto pt-6 border-t ${
          darkMode ? 'border-gray-800' : 'border-indigo-700'
        }`}>
          {isOpen ? (
            <>
              <div className={`mb-4 px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-emerald-700/50'}`}>
                <div className="flex items-center gap-3">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-indigo-400"
                    />
                  ) : (
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 border-emerald-400 ${
                      darkMode ? 'bg-gray-700' : 'bg-emerald-600'
                    }`}>
                      <span className="text-lg font-bold text-white">{getInitials(user.name)}</span>
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white truncate">{user.name}</p>
                    <p className={`text-xs truncate ${
                      darkMode ? 'text-gray-400' : 'text-emerald-100'
                    }`}>{user.email}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => window.location.href = '/'}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full transition-all duration-200 ${
                  darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-emerald-50 hover:bg-emerald-700/30'
                }`}
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </>
          ) : (
            <>
              <div className="mb-4 flex justify-center">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-indigo-400 hidden lg:block"
                  />
                ) : (
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 border-emerald-400 hidden lg:flex ${
                    darkMode ? 'bg-gray-700' : 'bg-emerald-600'
                  }`}>
                    <span className="text-base font-bold text-white">{getInitials(user.name)}</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => window.location.href = '/'}
                className={`flex items-center justify-center p-3 rounded-lg w-full transition-all duration-200 relative group ${
                  darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-emerald-50 hover:bg-emerald-700/30'
                }`}
              >
                <LogOut className="w-6 h-6" />
                
                {/* Tooltip */}
                <span className={`hidden lg:block absolute left-full ml-6 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 shadow-lg ${
                  darkMode ? 'bg-gray-700 text-white' : 'bg-emerald-700 text-white'
                }`}>
                  Logout
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Sidebar;
