import { useState,useEffect } from 'react';
import axios from 'axios'
import './App.css'

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  let lastIndex = currentPage * itemsPerPage;
  let firstIndex = lastIndex - itemsPerPage;

  async function getData() {
    try{
      setLoading(true);
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
      setData(res.data);
    }catch(error){
      console.log(error);
    }finally{
      setLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  // console.log(data);

  return (
    <>
      <h1>{currentPage}</h1>

      {
        data.slice(firstIndex,lastIndex).map(function(item){
          const{id,title} = item

          return(
            <div key={id}>
              <h4>{id}.{title}</h4>
            </div>
          )
        })
      }

      <section>
        <button disabled={currentPage === 1} onClick={()=>{setCurrentPage(currentPage-1)}}>Prev</button>

        {/* {
          [1,2,3,4,5,6,7,8,9,10].map((num)=>{
            // return <button onClick={()=>{setCurrentPage(num)}} disabled={currentPage==num}>{num}</button>
            return <button onClick={()=>{setCurrentPage(num)}} style={{background:currentPage==num ? "pink" : "inherit"}}>{num}</button>
          })
        } */}

        {
          [...Array(itemsPerPage).keys()].map((item)=>{
            return <button onClick={()=>{setCurrentPage(item+1)}} disabled={currentPage === item+1}>{item+1}</button>
          })
        }

        <button disabled={currentPage === 10} onClick={()=>{setCurrentPage(currentPage+1)}}>Next</button>
      </section>
    </>
  )
}

export default App
