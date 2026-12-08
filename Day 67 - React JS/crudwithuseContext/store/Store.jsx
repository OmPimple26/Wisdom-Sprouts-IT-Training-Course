import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const myContext = createContext();

export function Crudesh({ children }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name,setName] = useState("");
  const [image,setImage] = useState("");
  const [price,setPrice] = useState("");

  async function getData() {
    setLoading(false);

    try {
      const res = await axios.get("https://6afc5fe6892984c4494b80e4.mockapi.io/flower_shop");
      setData(res.data);
    } catch (error) {
      console.log(error);
    } 
    // finally {
    //   console.log("It's done bro");
    // }
  }

  useEffect(() => {
    getData();
  }, []);

  // console.log(data);
  // console.log("Store component");


  const addFlower = async(e) => {
    e.preventDefault();

    try {
      await axios.post("https://6afc5fe6892984c4494b80e4.mockapi.io/flower_shop",{name,image,price});
      console.log("Flower added successfully")
      alert("Flower added successfully")
    } catch (error) {
      console.log(error);
    } 
  }

  const deleteFlower = async(id) => {
    try{
      await axios.delete(`https://6afc5fe6892984c4494b80e4.mockapi.io/flower_shop/${id}`)
      alert("Flower deleted successfully");
      getData();
    }catch(error){
      console.log(error);
    }
  }

  return(
    <myContext.Provider value={{data,loading,addFlower,setName,setImage,setPrice,deleteFlower}}>
        {children}
    </myContext.Provider>
  )
}
