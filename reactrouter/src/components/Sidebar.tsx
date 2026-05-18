import './Sidebar.css';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' , path:'/dashboard'},
    { id: 'users', label: 'Users', icon: '👥', path: '/users'},
    { id: 'products', label: 'Products', icon: '📦', path: '/products'},
    { id: 'analytics', label: 'Analytics', icon: '📈' ,path: '/analytics' },
    { id: 'reports', label: 'Reports', icon: '📄' , path: '/reports'},
    { id: 'settings', label: 'Settings', icon: '⚙️' , path: '/settings' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' , path: '/notifications'},
    { id: 'help', label: 'Help', icon: '❓' , path: '/help'},
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({isActive})=>
              `sidebar-item ${isActive ? "active" : ""}`
            }
      
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

