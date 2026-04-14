import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Userdash = () => {

    const [input, setInput] = useState("")
    const [tasks, setTasks] = useState([])
    const [editId, setEditId] = useState(null)
    const [editValue, setEditValue] = useState("")
    const [searchInput, setSearchInput] = useState("")
    const [filter, setFilter] = useState("all")

    const navigate = useNavigate()

    const username = localStorage.getItem("username")
    const email = localStorage.getItem("email")
    const token = localStorage.getItem("token")

    useEffect(() => {
        if (!token) {
            navigate('/')
        } else {
            fetchTasks()
        }
    }, [])

    const handleLogout = () => {
        localStorage.clear()
        navigate('/')
    }

    const fetchTasks = () => {
        axios.get("http://localhost:3000/gettasks", {
            headers: { authorization: token }
        })
            .then((res) => setTasks(res.data))
            .catch((err) => console.log(err))
    }

    const handleAdd = () => {
        if (!input) return alert("Enter task!")

        axios.post("http://localhost:3000/sendtask",
            { input },
            { headers: { authorization: token } }
        )
            .then((res) => {
                alert(res.data.message)
                setInput("")
                fetchTasks()
            })
    }

    const handleDelete = (id) => {
        axios.delete("http://localhost:3000/deletetask", {
            data: { id },
            headers: { authorization: token }
        })
            .then((res) => {
                alert(res.data.message)
                fetchTasks()
            })
    }

    const handleEdit = (task) => {
        setEditId(task._id)
        setEditValue(task.title)
    }

    const handleSave = () => {
        axios.put("http://localhost:3000/editdata",
            { editId, editValue },
            { headers: { authorization: token } }
        )
            .then((res) => {
                alert(res.data.message)
                setEditId(null)
                setEditValue("")
                fetchTasks()
            })
    }

    const handleComplete = (id) => {
        axios.put("http://localhost:3000/complete",
            { id },
            { headers: { authorization: token } }
        )
            .then((res) => {
                alert(res.data.message)
                fetchTasks()
            })
    }

    let filteredTasks = tasks
        .filter((task) =>
            task.title.toLowerCase().includes(searchInput.toLowerCase())
        )
        .filter((task) => {
            if (filter === "completed") return task.completed
            if (filter === "pending") return !task.completed
            return true
        })

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-6">

            <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">

                {/* USER INFO */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
                    <div>
                        <h2 className="text-xl font-semibold">Hello, {username}</h2>
                        <p className="text-gray-500 text-sm">{email}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 text-white px-4 py-1 rounded-md hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>

                <h1 className="text-2xl font-bold text-center mb-6">TO-DO LIST</h1>

                {/* SEARCH */}
                <input
                    type="text"
                    placeholder="Search task"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full border p-2 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {/* FILTER */}
                <div className="flex flex-wrap gap-2 mb-4">
                    <button onClick={() => setFilter("all")} className="px-3 py-1 bg-gray-200 rounded-md">All</button>
                    <button onClick={() => setFilter("completed")} className="px-3 py-1 bg-green-200 rounded-md">Completed</button>
                    <button onClick={() => setFilter("pending")} className="px-3 py-1 bg-yellow-200 rounded-md">Pending</button>
                </div>

                {/* ADD */}
                <div className="flex flex-col sm:flex-row gap-2 mb-6">
                    <input
                        type="text"
                        placeholder="Enter task"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1 border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                        onClick={handleAdd}
                        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                    >
                        Add
                    </button>
                </div>

                {/* TASK LIST */}
                <div className="space-y-4">
                    {filteredTasks.map((task) => (

                        <div key={task._id} className="border p-3 rounded-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                            {editId === task._id ? (
                                <div className="flex gap-2 w-full">
                                    <input
                                        value={editValue}
                                        onChange={(e) => setEditValue(e.target.value)}
                                        className="flex-1 border p-2 rounded-md"
                                    />
                                    <button onClick={handleSave} className="bg-green-500 text-white px-3 rounded-md">Save</button>
                                </div>
                            ) : (
                                <>
                                    <p
                                        className={`flex-1 ${task.completed ? "line-through text-gray-400" : ""}`}
                                    >
                                        {task.title}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            disabled={task.completed}
                                            onClick={() => handleComplete(task._id)}
                                            className="bg-green-500 text-white px-2 py-1 rounded-md disabled:opacity-50"
                                        >
                                            Complete
                                        </button>

                                        <button
                                            onClick={() => handleDelete(task._id)}
                                            className="bg-red-500 text-white px-2 py-1 rounded-md"
                                        >
                                            Delete
                                        </button>

                                        <button
                                            onClick={() => handleEdit(task)}
                                            className="bg-yellow-400 text-white px-2 py-1 rounded-md"
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </>
                            )}

                        </div>

                    ))}
                </div>

            </div>
        </div>
    )
}

export default Userdash