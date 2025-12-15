import React, { useRef } from 'react'
// states are not under consideration . references are 
const UncontrolledFunComponent = () => {
    const Ref1 = useRef(null);
    const Ref2 = useRef(null);
    const handleSubmit = (e) => {
        alert(`Welcome ${Ref1.current.value} ${Ref2.current.value}`)
        e.preventDefault();
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
       first Name: <input type ="text" ref={Ref1}/>
        Lastname<input type = "text" ref={Ref2}/>
        <button type = "submit">Submit Form</button>
      </form>
    </div>
  )
}

export default UncontrolledFunComponent
