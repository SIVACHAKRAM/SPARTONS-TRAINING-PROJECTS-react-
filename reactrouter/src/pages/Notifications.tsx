import './PageStyles.css';

const Notifications = () => {
  const notifications = [
    { id: 1, title: 'New user registered', message: 'John Doe has created an account', time: '5 minutes ago', type: 'info' },
    { id: 2, title: 'Product out of stock', message: 'Monitor 4K is running low on inventory', time: '1 hour ago', type: 'warning' },
    { id: 3, title: 'Report generated', message: 'Monthly sales report is ready for download', time: '2 hours ago', type: 'success' },
    { id: 4, title: 'System update', message: 'A new system update is available', time: '1 day ago', type: 'info' },
  ];

  return (
    <div className="page-container">
      <h2>Notifications</h2>
      <div className="content-section">
        <div className="table-header">
          <h3>Recent Notifications</h3>
          <button className="action-btn">Mark All as Read</button>
        </div>
        <div className="notifications-list">
          {notifications.map((notification) => (
            <div key={notification.id} className={`notification-item ${notification.type}`}>
              <div className="notification-icon">
                {notification.type === 'info' && '🔔'}
                {notification.type === 'warning' && '⚠️'}
                {notification.type === 'success' && '✅'}
              </div>
              <div className="notification-content">
                <h4>{notification.title}</h4>
                <p>{notification.message}</p>
                <span className="notification-time">{notification.time}</span>
              </div>
              <button className="close-btn">×</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;

