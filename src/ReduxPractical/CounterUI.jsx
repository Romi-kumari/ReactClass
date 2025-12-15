import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, reset, addbyNum } from './CounterSlice';
const CounterUI = () => {
    const [value1, setvalue1] = useState(0);
    const counterValue = useSelector(state=>state.counter.count);
    const dispatch = useDispatch();
  return (
    <div>
        <h2>Count: {counterValue}</h2>
      <button onClick={()=>{dispatch(increment())}}>Increment</button>
      <button onClick={()=>{dispatch(decrement())}}>Decrement</button>
      <button onClick={()=>{dispatch(reset())}}>Reset</button>
      <input type="number" value={value1} onChange={(e)=>setvalue1(e.target.value)}/>
      <button onClick={()=>{dispatch(addbyNum(value1))}}>AddbyNum</button>

    </div>
  )
}

export default CounterUI
