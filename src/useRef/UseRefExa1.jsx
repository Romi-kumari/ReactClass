// DOM Reference -> access dom elements directly
// MUTABLE VALUES -> store timers, intervals, or previous values without causing re-renders
// it will not update, it just stores the value
// Instance variables -> keep track of values that should not trigger ui updates when changed
import React from 'react'
import { useEffect, useRef } from 'react';

const UseRefExa1 = () => {
    const myRef = useRef('');
    useEffect(() => {
        myRef.current.focus();
    },[])

  return (
    <div>
      <input type = 'text' ref={myRef}/>
    </div>
  )
}

export default UseRefExa1
