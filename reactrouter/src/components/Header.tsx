import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1>React 19 Application</h1>
        <div className="header-actions">
          <button className="header-btn">Profile</button>
          <button className="header-btn">Settings</button>
        </div>
      </div>
    </header>
  );
};

export default Header;

