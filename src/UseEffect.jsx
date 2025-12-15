// useEffect = side effects, to get the data from API
// component life cycle : Initialisation -> Mounting -> Update -> UnMounting -> Initialisation
// Mounting: connecting/adding to the DOM
// Updating: Changes to the page
// UnMounting: Disconnecting from the DOM
import React, {useEffect, useState} from 'react'

const UseEffect = () => {
   const [Like, setLike] = useState(0);
   const changeLike = () => {
     setLike((pre) => pre+1);
   }
   const deLike = () => {
    setLike((pre) => pre-1);
   }
   useEffect(() => {
     console.log("The component is mounted, Like")
     return () => console.log("The component is unmounted", Like)
   },[Like]) // if we remove the empty array it will be mounted as many times, the button is clicked
   
  return (
    <div>
      <h1>Likes : {Like}</h1>
       <button onClick={changeLike} onDoubleClick={deLike}>👍</button>
    </div>
  )
}

export default UseEffect
