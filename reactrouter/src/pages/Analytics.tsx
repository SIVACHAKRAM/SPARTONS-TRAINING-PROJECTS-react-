import './PageStyles.css';

const Analytics = () => {
  return (
    <div className="page-container">
      <h2>Analytics</h2>
      <div className="cards-grid">
        <div className="stat-card purple">
          <div className="stat-icon">👁️</div>
          <div className="stat-info">
            <h3>45,678</h3>
            <p>Page Views</p>
          </div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon">⏱️</div>
          <div className="stat-info">
            <h3>3m 24s</h3>
            <p>Avg. Session</p>
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>78.3%</h3>
            <p>Conversion Rate</p>
          </div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon">🎯</div>
          <div className="stat-info">
            <h3>2.4%</h3>
            <p>Bounce Rate</p>
          </div>
        </div>
      </div>
      <div className="content-section">
        <h3>Performance Metrics</h3>
        <div className="chart-placeholder">
          <p>📊 Chart visualization would go here</p>
          <p>Track your application's performance over time with detailed metrics and insights.</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

