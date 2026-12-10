import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Dashboard from "./Dashboard";
import StudentList from "./StudentList";
import { Outlet } from "react-router";

const Home = () => {
  return (
    <>
      <div style={{ height: "100vh", width: "100%", backgroundColor: "pink" }}>
        <Navbar />
        <section style={{ display: "flex" }}>
          <Sidebar />
          <Outlet/>
        </section>
      </div>
      {/* <StudentList /> */}
    </>
  );
};

export default Home;
