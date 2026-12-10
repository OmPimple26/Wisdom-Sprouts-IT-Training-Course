import { LuLayoutDashboard } from "react-icons/lu";
import { PiStudentDuotone } from "react-icons/pi";
import { Link, useLocation } from "react-router";

const Sidebar = () => {
  const loc = useLocation();
  console.log(loc);

  return (
    <div style={{height:'90.8vh',width:'300px',background:'lightblue', borderRight:'2px solid black', padding:'2rem'}}>
        <ul style={{listStyleType:'none', height:'100px'}}>
          <Link style={{textDecoration:'none', color:'black'}} to={"/"}><li style={{margin:'2rem', justifyContent:'center', textAlign:'center', alignItems:'center', fontSize:'18px', cursor:'pointer', background:loc.pathname == "/" ? "violet" : "inherit"}}><LuLayoutDashboard/> Dashboard</li></Link>
          <Link style={{textDecoration:'none', color:'black'}} to={"/students"}><li style={{margin:'2rem', justifyContent:'center', textAlign:'center', alignItems:'center', fontSize:'18px', cursor:'pointer', background:loc.pathname == "/students" ? "violet" : "inherit"}}><PiStudentDuotone/> Students</li></Link>
        </ul>
    </div>
  )
}

export default Sidebar