import { useState, useEffect } from 'react'
import './App.css'
import A from './components/A';
import axios from 'axios'

function App() {
  console.log("App Component")
  return (
    <div style={{height:'100vh', width:'100vw', background:'yellow', border:'4px solid #f1c40f'}}>
      <A/>
    </div>
  )
}

export default App
