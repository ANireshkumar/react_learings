import React, { useState } from 'react'

const Countersimple = () => {
    let [count, setCount] =useState(0);

   const  handleIncrease = () =>{
        setCount(count+1);
    }


  return (
    <>
    <p>This is a simple count function </p>
    <p>Count : {count}</p>
    <button onClick={handleIncrease}>Click</button>
    </>
  )
}

export default Countersimple