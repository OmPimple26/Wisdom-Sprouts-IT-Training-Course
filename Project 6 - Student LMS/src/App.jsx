import { useState, useEffect } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";
import "./App.css";

function App() {

  // Check whether admin is already logged in
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("adminLoggedIn") === "true";
  });

  const [activePage, setActivePage] = useState("Home");

  // Load students from localStorage instead of data.js
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");

    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  // Save students whenever the data changes
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Login
  const handleLogin = () => {
    localStorage.setItem("adminLoggedIn", "true");
    setIsLoggedIn(true);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    setIsLoggedIn(false);
    setActivePage("Home");
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Dashboard
      activePage={activePage}
      setActivePage={setActivePage}
      onLogout={handleLogout}
      studentsCount={students.length}
    >
      <Students
        students={students}
        setStudents={setStudents}
      />
    </Dashboard>
  );
}

export default App;
