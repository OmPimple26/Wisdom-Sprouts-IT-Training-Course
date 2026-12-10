// import { useState } from 'react'
// import { lazy, Suspense } from 'react'
// import './App.css'

// const Component1 = lazy(() => import('./components/ComponentA'));
// const Component2 = lazy(() => import('./components/ComponentB'));
// const Component3 = lazy(() => import('./components/ComponentC'));
// const Component4 = lazy(() => import('./components/ComponentD'));
// const Component5 = lazy(() => import('./components/ComponentE'));

// function App() {

//   return (
//     <>
//       <h1 style={{color:'purple', display:'flex', justifyContent:'center', alignItems:'center'}}>Dashboard</h1>

//       {/* Wrap with Suspense and provide a fallback UI */}
//       <Suspense fallback={<div>Loading chart...</div>}>
//         <Component1/>
//         <Component2/>
//         <Component3/>
//         <Component4/>
//         <Component5/>
//       </Suspense>
//     </>
//   )
// }

// export default App


// ------------------------------------------------------------------------------------------


// Lazy Loading =>

// import { useState } from "react";
// import { lazy, Suspense } from "react";
// import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
// import "./App.css";

// const Component1 = lazy(() => import("./components/ComponentA"));
// const Component2 = lazy(() => import("./components/ComponentB"));
// const Component3 = lazy(() => import("./components/ComponentC"));
// const Component4 = lazy(() => import("./components/ComponentD"));
// const Component5 = lazy(() => import("./components/ComponentE"));

// function App() {
//   return (
//     <>
//       {/* <h1 style={{color: "purple", display: "flex", justifyContent: "center", alignItems: "center",}}>Dashboard</h1> */}

//       <BrowserRouter>
//         <div className="dashboard">
//           {/* Header */}
//           <header className="header">
//             <h1>My Dashboard</h1>
//             <p>React Lazy Loading Dashboard</p>
//           </header>

//           {/* Navigation */}
//           <nav className="navbar">
//             <NavLink to="/" end>Component 1</NavLink>
//             <NavLink to="/component2">Component 2</NavLink>
//             <NavLink to="/component3">Component 3</NavLink>
//             <NavLink to="/component4">Component 4</NavLink>
//             <NavLink to="/component5">Component 5</NavLink>
//           </nav>

//           {/* Main Content */}
//           <main className="main-content">
//             <Suspense
//               fallback={
//                 <div className="loader">
//                   <div className="spinner"></div>
//                   <p>Loading component...</p>
//                 </div>
//               }
//             >
//               <Routes>
//                 <Route path="/" element={<Component1 />} />
//                 <Route path="/component2" element={<Component2 />} />
//                 <Route path="/component3" element={<Component3 />} />
//                 <Route path="/component4" element={<Component4 />} />
//                 <Route path="/component5" element={<Component5 />} />
//                 <Route path="*" element={<h2>404 - Page Not Found</h2>} />
//               </Routes>
//             </Suspense>
//           </main>

//           {/* Footer */}
//           <footer className="footer">
//             <p>Built with React, React Router and Lazy Loading</p>
//           </footer>
//         </div>
//       </BrowserRouter>
//     </>
//   );
// }

// export default App;


// ------------------------------------------------------------------------------------------


// Custom Hooks =>

import { useState } from "react";
import useCounter from "./customHooks/useCounter";
import "./App.css";
import fetchData from "./customHooks/fetchData";

function App() {
  // const {count, Increase, Decrease, Reset} = useCounter();
  const [count, Increase, Decrease, Reset] = useCounter();

  // const [data,loading,error] = fetchData("https://jsonplaceholder.typicode.com/posts");
  // console.log(data,loading,error)

  const [data,loading,error] = fetchData("https://fakestoreapi.noksha.dev/api/products");
  console.log(data,loading,error)

  return (
    <div style={{display:'flex', gap:'5px', padding:'5px'}}>
      <span style={{fontSize:'20px'}}>{count}</span>
      <button style={{fontSize:'20px'}} onClick={Increase}>+</button>
      <button style={{fontSize:'20px'}} onClick={Reset}>Reset</button>
      <button style={{fontSize:'20px'}} onClick={Decrease}>-</button>
    </div>
  );
}

export default App;
