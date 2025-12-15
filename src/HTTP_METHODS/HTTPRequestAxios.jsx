import React, { useState } from 'react'
import axios from 'axios'

const HTTPRequestAxios = () => {
    const [users, setusers] = useState([]);
    const [resMessage, setResMessage] = useState("");
    const [errMessage, setErrMessage] = useState("");

    const fetchData = () => {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(res => setusers(res.data))
        .catch(err => console.log(err))
    }

    const fetchSingleData = () => {
        axios.get("https://jsonplaceholder.typicode.com/users/3")
        .then(res => setusers([res.data]))
        .catch(err => console.log(err))
    }

    const postData = () => {
        const newData = {
            name : "Aman",
            username : "Aman_64",
            email : "aman64@gmail.com"
        }
        axios.post("https://jsonplaceholder.typicode.com/users", newData)
        .then(res=>{
            setResMessage("User added successfully!");
            setErrMessage("");
        })
        .catch(()=>{
            setErrMessage("Error in adding user");
            setResMessage("");
        })
    }

    const putData = () => {
        const updatedData = {
            name : "Updated Aman",
            username : "Aman_64",
            email : "updated@gmail.com"
        }
        axios.put("https://jsonplaceholder.typicode.com/users/1", updatedData)
        .then(()=>{
            setResMessage("Updated successfully!");
            setErrMessage("");
        })
        .catch(()=>{
            setErrMessage("Error in updating");
            setResMessage("");
        })
    }

    const deleteData = () => {
        axios.delete("https://jsonplaceholder.typicode.com/users/1")
        .then(()=>{
            setResMessage("Deleted successfully!");
            setErrMessage("");
        })
        .catch(()=>{
            setErrMessage("Error in deleting");
            setResMessage("");
        })
    }

    return (
        <div className='space-x-2' >
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md mr-2" onClick={fetchData}>Fetch Data</button>
        <button className="bg-yellow-600 text-black px-4 py-2 rounded-md mr-2" onClick={fetchSingleData}>Fetch Single Data</button>
        <button className="bg-green-600 text-white px-4 py-2 rounded-md mr-2" onClick={postData}>Post Data</button>
        <button className="bg-red-600 text-white px-4 py-2 rounded-md mr-2" onClick={deleteData}>Delete Data</button>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-md" onClick={putData}>Put Data</button>


            <p className='text-green-500 font-semibold'>{resMessage}</p>
            <p className='text-red-500 font-semibold'>{errMessage}</p>

            <ul>
                {users.map((item) => (
                    <li key={item.id}>
                        ID: {item.id} <br />
                        Name: {item.name} <br />
                        Email: {item.email} <br />
                        <hr />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default HTTPRequestAxios
