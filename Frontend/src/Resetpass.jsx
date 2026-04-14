import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Resetpass = () => {

    let [newPass, setNewPass] = useState("")
    let [confirmPass, setConfirmPass] = useState("")

    let forgotEmail = localStorage.getItem("forgotEmail")
    let navigate = useNavigate()

    let handleSubmit = (() => {
        if (newPass === confirmPass) {
            axios.post("http://localhost:3000/resetpass", { newPass, forgotEmail })
                .then((res) => {
                    alert(res.data.message)

                    if (res.data.flag) {
                        navigate("/")
                    }
                })
                .catch((err) => {
                    console.log(err);
                })
        }
        else {
            alert("Password does not match !")
        }
    })

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">

                <h2 className="text-2xl font-semibold text-center mb-6">
                    Reset Password
                </h2>

                <div className="flex flex-col gap-4">

                    <input
                        type="password"
                        placeholder="New password"
                        className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={(e) => setNewPass(e.target.value)}
                        value={newPass}
                    />

                    <input
                        type="password"
                        placeholder="Confirm password"
                        className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={(e) => setConfirmPass(e.target.value)}
                        value={confirmPass}
                    />

                    <button
                        onClick={handleSubmit}
                        className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
                    >
                        Reset Password
                    </button>

                </div>

            </div>
        </div>
    )
}

export default Resetpass