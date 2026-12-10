import React, { useState, useEffect } from 'react'
import axios from 'axios'

function fetchData(link){
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function getData(){
    try{
      setLoading(true)
      const res = await axios.get(link)
      setData(res.data)
    }catch(error){
      setError(error)
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
    getData()
  },[])

  return [data,loading,error]
}

export default fetchData