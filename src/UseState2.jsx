import React, { useState } from 'react';

const useState2 = () => {
  const [items, setItems] = useState([]);
  const [subjects, setSubjects] = useState(["React", "Java", "PHP"])
  const changeSubject = () => {
    setSubjects((preState) => {
        return ([...preState, "C++"])
    })
  }

  const addItem = () => {
    setItems(prevItems => [
      ...prevItems,
      `${prevItems.length + 1}`
    ]);
  };

  const removeItem = () => {
    setItems(prevItems => prevItems.slice(0, -1));  
    // removes last element
  };

  return (
    <div>
      <h1>Array Items</h1>

      <button onClick={addItem}>Add Item</button>
      <button onClick={removeItem}>Remove Item</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <h2>The subjects are : {subjects.join(',')}</h2>
      <button onClick={changeSubject}>Add sub</button>
    </div>
  );
};

export default useState2;
