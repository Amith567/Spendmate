import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [hoveringSidebar, setHoveringSidebar] = useState(false);
  const [hoveringMenuButton, setHoveringMenuButton] = useState(false);

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Show sidebar when hovering menu button or sidebar
  useEffect(() => {
    if (hoveringMenuButton || hoveringSidebar) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, [hoveringMenuButton, hoveringSidebar]);

  const toggleSidebar = () => {
    console.log('Toggle sidebar clicked, current state:', sidebarOpen);
    // Toggle pin state instead of just opening/closing
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setHoveringSidebar(false);
    setHoveringMenuButton(false);
  };

  const handleMenuButtonHover = (isHovering) => {
    setHoveringMenuButton(isHovering);
  };

  const handleSidebarHover = (isHovering) => {
    setHoveringSidebar(isHovering);
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`flex min-h-screen ${darkMode ? 'dark' : ''}`}>
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={closeSidebar} 
        darkMode={darkMode}
        onMouseEnter={() => handleSidebarHover(true)}
        onMouseLeave={() => handleSidebarHover(false)}
      />
      <div 
        className={`flex-1 flex flex-col overflow-x-hidden transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'lg:ml-0' : 'lg:ml-0'
        }`}
        style={{ width: '100%' }}
      >
        <Navbar 
          onMenuClick={toggleSidebar} 
          darkMode={darkMode} 
          onToggleDarkMode={toggleDarkMode}
          onMenuButtonHover={handleMenuButtonHover}
        />
        <div className={`flex-1 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
