// useState = store the data & update the states
import React, { useState } from 'react'

const UseState = () => {
    const [count, setCount] = useState(0);
    // const incre = () => {
    //     setCount(preVal => preVal + 1);
    // }
    const decre = () => {
        setCount(preVal => preVal - 1);

    }
    return (
    <div>
        
        <h1>Count: {count}</h1>
        <button onClick={() => setCount(preVal => preVal + 1)}>Increment</button>
        
        <button onClick={decre}>Decrement</button>
      
    </div>
  )
}

export default UseState
