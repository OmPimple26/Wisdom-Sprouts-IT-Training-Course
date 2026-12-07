function Dashboard({ activePage, setActivePage, onLogout, children, studentsCount }) {
  const menuItems = [
    "Home",
    "Course",
    "Students",
    "Payment",
    "Report",
    "Settings"
  ];

  return (
    <div className="dashboard">

      <aside className="sidebar">

        <h3 className="logo">
          <span>|</span> CRUD OPERATIONS
        </h3>

        <div className="admin-profile">
          <img
            // src="https://randomuser.me/api/portraits/men/32.jpg"
            src="data:image/jpeg;base64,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"
            alt="Admin"
          />
          <h4>Kirti Deshmukh</h4>
          <p>Admin</p>
        </div>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={activePage === item ? "active" : ""}
              onClick={() => setActivePage(item)}
            >
              {item === "Home" && "⌂"}
              {item === "Course" && "▣"}
              {item === "Students" && "♙"}
              {item === "Payment" && "▤"}
              {item === "Report" && "▧"}
              {item === "Settings" && "⚙"}

              <span>{item}</span>
            </button>
          ))}
        </nav>

        <button className="logout-btn" onClick={onLogout}>
          ↪ <span>Logout</span>
        </button>

      </aside>

      <main className="main-content">

        <header className="topbar">
          <span> </span>
          <div className="topbar-right">
            <input type="text" placeholder="Search..." />
            <span>♧</span>
          </div>
        </header>

        {activePage === "Home" ? (
          <div className="dashboard-content">
            <h3>Dashboard</h3>

            <div className="stats-container">

              <div className="stat-card students-card">
                <div>
                  <span>♙</span>
                  <p>Students</p>
                </div>
                <h2>{studentsCount}</h2>
              </div>

              <div className="stat-card course-card">
                <div>
                  <span>▣</span>
                  <p>Course</p>
                </div>
                <h2>10</h2>
              </div>

              <div className="stat-card payment-card">
                <div>
                  <span>₹</span>
                  <p>Payments</p>
                </div>
                <h2>INR 500,000</h2>
              </div>

              <div className="stat-card users-card">
                <div>
                  <span>♙</span>
                  <p>Users</p>
                </div>
                <h2>3</h2>
              </div>

            </div>
          </div>
        ) : activePage === "Students" ? (
          children
        ) : (
          <div className="dashboard-content">
            <h3>{activePage}</h3>
            <p className="coming-soon">
              This section is not implemented yet.
            </p>
          </div>
        )}

      </main>
    </div>
  );
}

export default Dashboard;