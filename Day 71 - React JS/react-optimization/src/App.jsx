// Performance Optimization ->

// import { useState, useCallback, useMemo } from 'react'
// import './App.css'
// import Child from './Child'

// function App() {
//   const[state, setState] = useState(0)
//   const[childCount, setChildCount] = useState(0)

//   console.log("Parent is rendering...")

//   const result = useCallback(function HeavyCalculation(){
//     console.log("Calculating the value...")
//     return Math.floor(Math.random()*255) * 1000 * 1000
//   }, [state])

//   return (
//     <>
//       <p>{result}</p>
//       <h1>{state}</h1>

//       <Child childCount={childCount}/>

//       <button onClick={function(){setState(state+1)}}>+</button>
//       <button onClick={() => {setChildCount(childCount+1)}}>Child +</button>
//     </>
//   )
// }

// export default App


//------------------------------------------------------------------------------------------


// Local and Session Storage ->

import './App.css'
import Child from './Child'

function App() {
  function addData(){
    localStorage.setItem('students', ["Om","Soham","Anushka","Vaishnavi"]);
    alert("Successful");
  }

  return (
    <div>
      <button onClick={addData}>Add</button>
      <Child/>
    </div>
  )
}

export default App
