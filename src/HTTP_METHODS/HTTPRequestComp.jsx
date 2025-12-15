import React, { useEffect, useState } from 'react'
// for APIs -> JSONplaceholder and DummyJSON
const HTTPRequestComp = () => {
    const[post, setpost] = useState([]);
    useEffect(()=> {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json()) // .json() -> instead of parse we can use this
    .then(data => {
        console.log(data);
        setpost(data);
    })
},[])
  return (
    <div>
      <ul>
        {
            post.map((item)=>{
                return(
                    <li key={item.id}>
                        ID: {item.id}<br/>
                        Title: {item.title}<br/>
                        Body: : {item.body}<br/>
                         
                    </li>
                )
            })
        }
      </ul>
    </div>
  )
}

export default HTTPRequestComp
