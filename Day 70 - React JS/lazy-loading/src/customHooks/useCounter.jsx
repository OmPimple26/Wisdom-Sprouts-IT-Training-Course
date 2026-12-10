import React, { useState } from 'react'

const useCounter = () => {
  const [count, setCount] = useState(0);

  function Increase(){
    setCount(count+1);
  }

  function Decrease(){
    setCount(count-1);
  }

  function Reset(){
    setCount(0);
  }

  // return {count, Increase, Decrease, Reset}
  return [count, Increase, Decrease, Reset]
}

export default useCounter