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
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6bcuOoImMm9hiCdIe8Xi8Bs0n7lYqhRjQspGBRZhx5A&s=10"
            alt="Admin"
          />
          <h4>Karthi Madesh</h4>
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