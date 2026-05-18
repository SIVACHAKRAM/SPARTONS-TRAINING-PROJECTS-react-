import './PageStyles.css';

const Reports = () => {
  const reports = [
    { id: 1, title: 'Monthly Sales Report', date: '2024-12-01', status: 'Completed' },
    { id: 2, title: 'User Activity Report', date: '2024-12-15', status: 'In Progress' },
    { id: 3, title: 'Inventory Report', date: '2024-12-10', status: 'Completed' },
    { id: 4, title: 'Financial Summary', date: '2024-12-20', status: 'Pending' },
  ];

  return (
    <div className="page-container">
      <h2>Reports</h2>
      <div className="content-section">
        <div className="table-header">
          <h3>Generated Reports</h3>
          <button className="primary-btn">Generate New</button>
        </div>
        <div className="reports-list">
          {reports.map((report) => (
            <div key={report.id} className="report-item">
              <div className="report-icon">📄</div>
              <div className="report-details">
                <h4>{report.title}</h4>
                <p>Generated on: {report.date}</p>
              </div>
              <span className={`badge ${report.status.toLowerCase().replace(' ', '-')}`}>
                {report.status}
              </span>
              <button className="action-btn">Download</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;

