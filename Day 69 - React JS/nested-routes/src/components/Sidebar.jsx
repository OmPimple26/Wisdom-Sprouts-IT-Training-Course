import { LuLayoutDashboard } from "react-icons/lu";
import { PiStudentDuotone } from "react-icons/pi";

const Sidebar = () => {
  return (
    <div style={{height:'90.8vh',width:'300px',background:'lightblue', borderRight:'2px solid black', padding:'2rem'}}>
        <ul style={{listStyleType:'none', height:'100px'}}>
          <li style={{margin:'2rem', justifyContent:'center', textAlign:'center', alignItems:'center', fontSize:'18px', cursor:'pointer'}}><LuLayoutDashboard/> Dashboard</li>
          <li style={{margin:'2rem', justifyContent:'center', textAlign:'center', alignItems:'center', fontSize:'18px', cursor:'pointer'}}><PiStudentDuotone/> Students</li>
        </ul>
    </div>
  )
}

export default Sidebar