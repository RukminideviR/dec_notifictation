import '../../styles/Dashboard.css';

const ManagerDashboard = () => {
  return (
    <div className="dashboard-grid">
      <div className="dashboard-card card-primary">
        <h2>📈 Manager Dashboard</h2>
        <p>Manage your team and projects</p>
      </div>

      <div className="dashboard-card">
        <h3>👥 Team Members</h3>
        <p className="stat-number">15</p>
        <p>Under Your Supervision</p>
        <button className="btn btn-secondary">View Team</button>
      </div>

      <div className="dashboard-card">
        <h3>📋 Active Projects</h3>
        <p className="stat-number">6</p>
        <p>In Progress</p>
        <button className="btn btn-secondary">View Projects</button>
      </div>

      <div className="dashboard-card">
        <h3>✅ Tasks</h3>
        <p className="stat-number">42</p>
        <p>Total Tasks</p>
        <button className="btn btn-secondary">Manage Tasks</button>
      </div>

      <div className="dashboard-card">
        <h3>📊 Performance</h3>
        <p className="stat-number">92%</p>
        <p>Team Productivity</p>
        <button className="btn btn-secondary">Analyze</button>
      </div>

      <div className="dashboard-card">
        <h3>📅 Approvals</h3>
        <p className="stat-number">5</p>
        <p>Pending Approvals</p>
        <button className="btn btn-secondary">Review</button>
      </div>

      <div className="dashboard-card">
        <h3>💬 Announcements</h3>
        <p>Team Notifications</p>
        <button className="btn btn-secondary">Send</button>
      </div>
    </div>
  );
};

export default ManagerDashboard;
