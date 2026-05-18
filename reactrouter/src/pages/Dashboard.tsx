import './PageStyles.css';

const Dashboard = () => {
  return (
    <div className="page-container">
      <h2>Dashboard</h2>
      <div className="cards-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>1,234</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>567</h3>
            <p>Products</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>$45.2K</h3>
            <p>Revenue</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-info">
            <h3>23.5%</h3>
            <p>Growth</p>
          </div>
        </div>
      </div>
      <div className="content-section">
        <h3>Recent Activity</h3>
        <p>Welcome to your dashboard! Here you can see an overview of your application's performance and key metrics.</p>
      </div>
    </div>
  );
};

export default Dashboard;

