import React, { useState } from 'react';

const ControlledFunctionComponent = () => {
   // const [firstname, setFirstname] = useState('');
  // const [lastname, setLastname] = useState('');
  // const [review, setReview] = useState('');
//   const addFirstname = (e) => {
//     setFirstname(e.target.value);
//   };

//   const addLastname = (e) => {
//     setLastname(e.target.value);
//   };

//   const addReview = (e) => {
//     setReview(e.target.value);
//   };
  const [myData, setMyData] = useState({
    fname: "",
    lname: "",
    review: "", 
    state: ""
  });
  const handleInputs = (e) => {
    const { name, value } = e.target;
    setMyData((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`WELCOME ${myData.fname} ${myData.lname}, You have chosen ${myData.state}`);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        First Name:
        <input
          type="text" 
          value={myData.fname} 
          onChange={handleInputs}
          name="fname"
          className="border-2"
        />
        <br />

        Last Name:
        <input
          type="text"
          value={myData.lname}
          onChange={handleInputs}
          name="lname"
          className="border-2"
        />
        <br />

        Write Review:
        <textarea
          value={myData.review}
          onChange={handleInputs}
          name="review"
          className="border-2 "
        ></textarea>
        <br />

        Choose State:
        <select
          name="state"
          value={myData.state}
          onChange={handleInputs}
          className="border-2"
        >
          <option value="">Select State</option>
          <option value="State1">State1</option>
          <option value="State2">State2</option>
          <option value="State3">State3</option>
          <option value="State4">State4</option>
        </select>

        <br /><br />

        <button>Submit Form</button>

        <h2>Firstname: {myData.fname}</h2>
        <h2>Lastname: {myData.lname}</h2>
        <h2>Review: {myData.review}</h2>
        <h2>State: {myData.state}</h2>
      </form>
    </div>
  );
};

export default ControlledFunctionComponent;

