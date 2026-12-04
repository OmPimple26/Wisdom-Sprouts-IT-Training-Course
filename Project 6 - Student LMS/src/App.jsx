import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";
import initialStudents from "../data.js";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("Home");

  const [students, setStudents] = useState(initialStudents);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <Dashboard
      activePage={activePage}
      setActivePage={setActivePage}
      onLogout={() => {
        setIsLoggedIn(false);
        setActivePage("Home");
      }}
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
