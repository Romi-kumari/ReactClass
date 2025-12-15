import React, { useReducer } from 'react'

const UseReducerExa1 = () => {
    const initialCountState = 0;
    const reducerCount = (state, action) => {
        switch(action){
            case 'increment':
                return state +1;
            case 'decrement' :
                return state - 1;
            case 'reset':
                return initialCountState;
            default :
            return state;
        }

    }
    const [countState,dispathCount] = useReducer(reducerCount,initialCountState)
  return (
    <div>
      <h1>value : {countState}</h1>
      <button onClick={()=>dispathCount('increment')}>Increase</button>
      <button onClick={()=>dispathCount('decrement')}>Decrease</button>
      <button onClick={()=>dispathCount('reset')}>Reset</button>
    </div>
  )
}

export default UseReducerExa1
