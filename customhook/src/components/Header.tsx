import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">CustomHook Dashboard</h1>
        <div className="header-actions">
          <span className="user-info">Welcome, Admin</span>
        </div>
      </div>
    </header>
  );
};

export default Header;

