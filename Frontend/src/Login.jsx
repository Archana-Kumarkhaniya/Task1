import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleLogin = (() => {

        axios.post('http://localhost:3000/login', { email, password })
            .then((res) => {
                alert(res.data.message)

                if (res.data.token) {
                    localStorage.setItem('token', res.data.token)
                    localStorage.setItem('username', res.data.username)
                    localStorage.setItem('email', res.data.email)
                    navigate('/userdash')
                }
            })
            .catch((err) => {
                console.log(err);
            })

        setEmail('')
        setPassword('')
    })

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">

                <h2 className="text-2xl font-semibold text-center mb-6">
                    Login
                </h2>

                <div className="flex flex-col gap-4">

                    <input
                        type="text"
                        placeholder="Enter your email"
                        className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                    />

                    <input
                        type="text"
                        placeholder="Enter your password"
                        className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                    />

                    <button
                        onClick={handleLogin}
                        className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
                    >
                        Login
                    </button>
                </div>

                <div className="text-sm text-center mt-4 space-y-2">
                    <p>
                        Don’t have an account?{" "}
                        <Link to="/signup" className="text-blue-500 hover:underline">
                            Sign up
                        </Link>
                    </p>

                    <p>
                        Forgot your password?{" "}
                        <Link to="/forgotpass" className="text-blue-500 hover:underline">
                            Reset it
                        </Link>
                    </p>
                </div>

            </div>
        </div>
    )
}

export default Login