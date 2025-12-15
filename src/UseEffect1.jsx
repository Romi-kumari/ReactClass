import React, { useState } from 'react'

const UseEffect1 = () => {
  const [show, setShow] = useState(false); 

  const showPassword = () => setShow(true);
  const hidePassword = () => setShow(false);

  return (
    <div>
      <input 
        type={show ? "text" : "password"} 
      />

      <button onClick={showPassword}>Show</button>
      <button onClick={hidePassword}>Hide</button>
    </div>
  )
}

export default UseEffect1;
