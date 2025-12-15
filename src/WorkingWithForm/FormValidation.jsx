import React, { useState } from 'react';

const FormValidation = () => {
  const [myData, setMyData] = useState({
    fname: "",
    lname: ""
  });

  const [err, setErr] = useState({
    fnameErr: "",
    lnameErr: ""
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

    let fnameErr = "";
    let lnameErr = "";

    if (!myData.fname) {
      fnameErr = "First name field is required";
    }
    if (!myData.lname) {
      lnameErr = "Last name field is required";
    }

    setErr({ fnameErr, lnameErr });
    // If no errors, show success
    if (!fnameErr && !lnameErr) {
      alert(`WELCOME ${myData.fname} ${myData.lname}`);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>First Name:</label>
        <input
          type="text"
          value={myData.fname}
          onChange={handleInputs}
          name="fname"
          className="border-2"
        />
        <br />
        <span style={{ color: "red" }}>{err.fnameErr}</span>
        <br />

        <label>Last Name:</label>
        <input
          type="text"
          value={myData.lname}
          onChange={handleInputs}
          name="lname"
          className="border-2"
        />
        <br />
        <span style={{ color: "red" }}>{err.lnameErr}</span>

        <br />
        <button type="submit" className="border-2 p-1 mt-2">Submit</button>
      </form>
    </div>
  );
};

export default FormValidation;
