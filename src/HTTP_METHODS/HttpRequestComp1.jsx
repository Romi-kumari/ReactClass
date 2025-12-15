import React, { useEffect, useState } from "react";

const HTTPRequestComp = () => {
  const [posts, setPosts] = useState([]);
  const [resMessage, setResMessage] = useState("");
  const [errMessage, setErrMessage] = useState("");
 // fetching the data
  const fetchUsers = () => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        console.log(data.users);
        setPosts(data.users);
        setErrMessage("");
      })
      .catch(() => setErrMessage("Failed to fetch users!"));
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  // used for adding the users
  const postData = () => {
    const newData = { userId: 400, title: "React class" };

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newData),
    })
      .then((res) => {
        console.log(res.status);
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => {
        console.log(data);
        setResMessage("Post added successfully");
        setErrMessage("");
      })
      .catch(() => {
        setErrMessage("Post NOT added, FAILED!!");
        setResMessage("");
      });
  };
  // used for updation
  const putData = () => {
    const newData = { 
        userId: 400, 
        title: "Updated Title" 
    };

    fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setResMessage("Post updated successfully");
        setErrMessage("");
      })
      .catch(() => {
        setErrMessage("Update FAILED!!");
        setResMessage("");
      });
  };

  const deleteData = () => {
    fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setResMessage("Post deleted successfully");
        setErrMessage("");
      })
      .catch(() => {
        setErrMessage("Delete FAILED!!");
        setResMessage("");
      });
  };

  return (
    <div>
      <button onClick={fetchUsers}>Fetch Data</button>
      <button onClick={postData}>POST Data</button>
      <button onClick={putData}>PUT Data</button>
      <button onClick={deleteData}>DELETE Data</button>

      <p>{resMessage}</p>
      <p>{errMessage}</p>

      {posts.length > 0 && (
        <ul>
          {posts.map((item) => (
            <li key={item.id}>
              ID: {item.id} <br />
              First Name: {item.firstName} <br />
              Last Name: {item.lastName} <br />
              Age: {item.age} <br />
              Email: {item.email} <br />
              <hr />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HTTPRequestComp;
