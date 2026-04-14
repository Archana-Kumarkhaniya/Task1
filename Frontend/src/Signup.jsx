import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const Signup = () => {

    const [data, setData] = useState({
        name: '',
        email: '',
        password: '',
        confirmpw: ''
    })

    const handleSignup = (() => {
        axios.post('http://localhost:3000/signup', data)
            .then((res) => {
                alert(res.data.message)
            })
            .catch((err) => {
                console.log(err);
            })

        setData({
            name: '',
            email: '',
            password: '',
            confirmpw: ''
        })
    })

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">

                <h2 className="text-2xl font-semibold text-center mb-6">
                    Create Account
                </h2>

                <div className="flex flex-col gap-4">

                    <input
                        type="text"
                        placeholder="Enter your name"
                        className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={(e) => setData({ ...data, name: e.target.value })}
                        value={data.name}
                    />

                    <input
                        type="text"
                        placeholder="Enter your email"
                        className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={(e) => setData({ ...data, email: e.target.value })}
                        value={data.email}
                    />

                    <input
                        type="text"
                        placeholder="Enter your password"
                        className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={(e) => setData({ ...data, password: e.target.value })}
                        value={data.password}
                    />

                    <input
                        type="text"
                        placeholder="Enter confirm password"
                        className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={(e) => setData({ ...data, confirmpw: e.target.value })}
                        value={data.confirmpw}
                    />

                    <button
                        onClick={handleSignup}
                        className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
                    >
                        Sign Up
                    </button>
                </div>

                <p className="text-sm text-center mt-4">
                    Already have an account?{" "}
                    <Link to="/" className="text-blue-500 hover:underline">
                        Log In
                    </Link>
                </p>

            </div>
        </div>
    )
}

export default Signup