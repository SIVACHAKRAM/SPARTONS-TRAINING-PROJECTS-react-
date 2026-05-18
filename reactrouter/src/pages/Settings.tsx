import './PageStyles.css';

const Settings = () => {
  return (
    <div className="page-container">
      <h2>Settings</h2>
      <div className="content-section">
        <h3>General Settings</h3>
        <div className="settings-form">
          <div className="form-group">
            <label>Application Name</label>
            <input type="text" placeholder="React 19 Application" className="form-input" />
          </div>
          <div className="form-group">
            <label>Email Notifications</label>
            <div className="toggle-group">
              <input type="checkbox" id="email-notif" defaultChecked />
              <label htmlFor="email-notif">Enable email notifications</label>
            </div>
          </div>
          <div className="form-group">
            <label>Theme</label>
            <select className="form-input">
              <option>Light</option>
              <option>Dark</option>
              <option>Auto</option>
            </select>
          </div>
          <div className="form-group">
            <label>Language</label>
            <select className="form-input">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>
          <button className="primary-btn">Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

