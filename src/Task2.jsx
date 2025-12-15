import './TailwindCSS.css'
import React from 'react'

const Task2 = () => {
  return (
    <div className="bg-white flex flex-col items-center text-center p-4 ">
      <img
        src="https://www.mockofun.com/wp-content/uploads/2019/12/circle-profile-pic-768x730.jpg"
        className="h-16 w-16 rounded-full mb-3"
        alt="profile"
      />
      <p className="italic text-black">
        "Tailwind CSS made designing so simple! I could create
      </p>
      <p className="italic text-black mb-2">
        responsive layouts without writing a single css file"
      </p>
      <p className="font-bold text-black">-Ankit Sharma</p>
      <p className="text-gray-500">Frontend Developer</p>
    </div>
  )
}

export default Task2
