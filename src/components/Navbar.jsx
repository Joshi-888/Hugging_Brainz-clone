import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, MoreHorizontal, Moon, Sun, Hexagon } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  const navItems = [
    { name: 'Models', path: '/models' },
    { name: 'Datasets', path: '/datasets' },
    { name: 'Spaces', path: '/spaces' },
    { name: 'Docs', path: '/docs' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Pricing', path: '/pricing' },
  ];

  const handleMenuClick = (menuName) => {
    alert(`${menuName} options coming soon!`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="ns-logo-link" style={{ flexShrink: 0 }}>
          <span style={{ fontSize: '1.75rem', lineHeight: 1 }}>🤗</span>
          <span>Hugging_Brainz</span>
        </Link>
        
        <div className="nav-search">
          <Search size={16} />
          <input type="text" placeholder="Search models, datasets, users..." />
        </div>
      </div>
      
      <div className="navbar-right">
        <div className="nav-links">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path}
              className={location.pathname === item.path || (location.pathname === '/' && item.path === '/models') ? 'nav-item-active' : ''}
            >
              {item.name}
            </Link>
          ))}
          <button 
            className="icon-btn" 
            title="More Options" 
            onClick={() => handleMenuClick('More')}
          >
            <MoreHorizontal size={20} />
          </button>
        </div>
        
        <div className="nav-divider"></div>
        
        <div className="nav-actions">
          <button 
            className="icon-btn" 
            title="Toggle Theme" 
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button 
            className="icon-btn" 
            title="Profile Details" 
            onClick={() => handleMenuClick('Profile')}
          >
            <User size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
