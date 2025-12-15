import React, { useState } from 'react'
import axios from 'axios'

const TaskAxios = () => {
  const [users, setUsers] = useState([]);
  const [resMessage, setResMessage] = useState("");
  const [errMessage, setErrMessage] = useState("");

  const fetchData = () => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err))
  }

  
  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
    setResMessage(`User with ID ${id} deleted`);
    setErrMessage("");
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">User Management Table</h2>

      <button 
        onClick={fetchData} 
        className="bg-blue-600 text-white px-4 py-2 rounded mt-3"
      >
        Fetch Data
      </button>

      <p className="text-green-600">{resMessage}</p>
      <p className="text-red-600 font-semibold">{errMessage}</p>

      <table className="w-full border mt-4">
        <thead>
          <tr className="border bg-white-200">
            <th className="border p-2">S. ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((item) => (
            <tr key={item.id} className="border">
              <td className="border p-2">{item.id}</td>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2">{item.email}</td>
              <td className="border p-2 text-center">
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  )
}

export default TaskAxios
