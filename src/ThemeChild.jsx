import React from 'react'

const ThemeChild = (props) => {
    console.log("Child component rendered")
  return (
    <div>
      <button onClick={props.countFunc}>Increment</button>
    </div>
  )
}

export default React.memo(ThemeChild)
