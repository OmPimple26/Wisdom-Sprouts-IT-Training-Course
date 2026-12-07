import { useState,useEffect } from "react";
import { createContext } from "react";
import axios from 'axios'

export const myContext = createContext();

export function Store({ children }) {
  const [data, setData] = useState([]);

  async function getData() {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
      setData(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      console.log("It's done bro");
    }
  }

  useEffect(() => {
    getData();
  }, []);

  console.log(data);
  console.log("Store component");

  return(
    <myContext.Provider value={{data,setData}}>
      {children}
    </myContext.Provider>
  );
}
