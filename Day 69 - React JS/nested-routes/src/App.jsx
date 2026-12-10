import { useState } from 'react'
import './App.css'
import {Routes,Route} from 'react-router'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import StudentList from './pages/StudentList'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}>
          {/* <Route path='dashboard' element={<Dashboard/>}/> */}
          <Route index element={<Dashboard/>}/>
          <Route path='students' element={<StudentList/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
