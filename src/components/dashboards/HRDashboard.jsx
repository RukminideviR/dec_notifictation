import '../../styles/Dashboard.css';

const HRDashboard = () => {
  return (
    <div className="dashboard-grid">
      <div className="dashboard-card card-primary">
        <h2>👥 HR Dashboard</h2>
        <p>Manage employees and HR operations</p>
      </div>

      <div className="dashboard-card">
        <h3>👔 Employees</h3>
        <p className="stat-number">127</p>
        <p>Total Employees</p>
        <button className="btn btn-secondary">View All</button>
      </div>

      <div className="dashboard-card">
        <h3>📝 Leave Requests</h3>
        <p className="stat-number">12</p>
        <p>Pending Approvals</p>
        <button className="btn btn-secondary">Review</button>
      </div>

      <div className="dashboard-card">
        <h3>🎯 Recruitment</h3>
        <p className="stat-number">8</p>
        <p>Open Positions</p>
        <button className="btn btn-secondary">Manage</button>
      </div>

      <div className="dashboard-card">
        <h3>📊 Attendance</h3>
        <p className="stat-number">95.2%</p>
        <p>This Month</p>
        <button className="btn btn-secondary">Details</button>
      </div>

      <div className="dashboard-card">
        <h3>💼 Payroll</h3>
        <p className="stat-number">₹45.5L</p>
        <p>Monthly Budget</p>
        <button className="btn btn-secondary">View</button>
      </div>

      <div className="dashboard-card">
        <h3>🏆 Performance</h3>
        <p>Quarterly Reviews</p>
        <button className="btn btn-secondary">Evaluate</button>
      </div>
    </div>
  );
};

export default HRDashboard;
