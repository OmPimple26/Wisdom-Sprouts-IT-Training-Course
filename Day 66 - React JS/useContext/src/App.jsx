import { useState, useEffect } from 'react'
import './App.css'
import A from './components/A';
import axios from 'axios'

function App() {
  const [data,setData] = useState([]);

  async function getData(){
    try{
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts")
      setData(res.data)
    }catch(error){
      console.log(error)
    }finally{
      console.log("It's done bro")
    }
  }

  useEffect(()=>{
    getData()
  },[])

  console.log(data)
  console.log("App component")

  return (
    <div style={{height:'100vh', width:'100vw', background:'yellow', border:'4px solid #f1c40f'}}>
      <A data={data} setData={setData}/>
    </div>
  )
}

export default App
