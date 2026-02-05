import '../../styles/Dashboard.css';

const AccountantDashboard = () => {
  return (
    <div className="dashboard-grid">
      <div className="dashboard-card card-primary">
        <h2>💰 Accountant Dashboard</h2>
        <p>Manage finances and accounts</p>
      </div>

      <div className="dashboard-card">
        <h3>💵 Revenue</h3>
        <p className="stat-number">₹125.5L</p>
        <p>Monthly Revenue</p>
        <button className="btn btn-secondary">View Details</button>
      </div>

      <div className="dashboard-card">
        <h3>💸 Expenses</h3>
        <p className="stat-number">₹45.2L</p>
        <p>Monthly Expenses</p>
        <button className="btn btn-secondary">Analyze</button>
      </div>

      <div className="dashboard-card">
        <h3>📈 Profit</h3>
        <p className="stat-number">₹80.3L</p>
        <p>Net Profit</p>
        <button className="btn btn-secondary">Report</button>
      </div>

      <div className="dashboard-card">
        <h3>📋 Invoices</h3>
        <p className="stat-number">234</p>
        <p>This Month</p>
        <button className="btn btn-secondary">Manage</button>
      </div>

      <div className="dashboard-card">
        <h3>💳 Payments</h3>
        <p className="stat-number">156</p>
        <p>Pending Payments</p>
        <button className="btn btn-secondary">Process</button>
      </div>

      <div className="dashboard-card">
        <h3>📊 Financial Reports</h3>
        <p>Generate Reports</p>
        <button className="btn btn-secondary">Create</button>
      </div>

      <div className="dashboard-card">
        <h3>🏦 Bank Accounts</h3>
        <p className="stat-number">3</p>
        <p>Active Accounts</p>
        <button className="btn btn-secondary">View</button>
      </div>

      <div className="dashboard-card">
        <h3>📝 Ledger</h3>
        <p>View Transactions</p>
        <button className="btn btn-secondary">Open</button>
      </div>
    </div>
  );
};

export default AccountantDashboard;
