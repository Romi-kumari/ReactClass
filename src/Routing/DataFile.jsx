import React from 'react'

const DataFile = () => {
    const queryparam = new URLSearchParams(window.location.search);
    const name = queryparam.get('name')
    const reg = queryparam.get('reg')
  return (
    <div>
        This is the data file
      <p>Name: {name}</p>
      <p>Registration number: {reg}</p>
    </div>
  )
}

export default DataFile
