import React from 'react'
import {useLocation} from 'react-router-dom'
const About = () => {
  const loc = useLocation();
  const {compName, Locationcomp, Work} = loc.state || {};
  return (
    <div>
      <p>This is about page!</p>
      <p>Company name: {compName}</p>
      <p>Location {Locationcomp}</p>
      <p>Work : {Work}</p>
      </div>
  )
}

export default About
