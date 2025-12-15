import React from 'react'
import Contact from './Contact'
import Home from './Home'
import About from './About'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import DataFile from './DataFile'

const ParentRouting = () => {
  const aboutData = {
    compName: "Infosys",
    Locationcomp:"Bangalore",
    Work:"MERN-Stack"
  }
  const NavigatePage = () => {
    const navigate = useNavigate();
    return (
      <div>
        <button onClick={() => navigate(-1)}>Previous</button>
        <butoon onClick={() => navigate(1)}>Next</butoon>
      </div>
    )
  }
  return (
    <div>
      <BrowserRouter>
        <nav style={{display: "flex", gap: "1rem"}}>
          <Link to="/">Home</Link>
          <Link to="/datafile?name=Romi&reg=1234567">Data</Link>
          <Link to="/about" state={aboutData}>About</Link>
          <Link to="/contact?id=4">Contact</Link>
          {<NavigatePage/>}
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/datafile" element={<DataFile />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </BrowserRouter>
    </div>
  )
}

export default ParentRouting
