import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Forgotpass = () => {

    let [forgotEmail, setForgotEmail] = useState("")
    let [otp, setOtp] = useState("")
    let [changeCom, setChangeCom] = useState(false)

    let navigate = useNavigate()

    let handleSend = (() => {

        axios.post("http://localhost:3000/forgot", { forgotEmail })

            .then((res) => {
                alert(res.data.message)
                if (res.data.flag) {
                    setChangeCom(true)
                }
                else {
                    setChangeCom(false)
                }
            })
            .catch((err) => {
                console.log(err);
            })
    })

    let handleSubmit = (() => {
        axios.post("http://localhost:3000/otp", { otp, forgotEmail })
            .then((res) => {
                alert(res.data.message)
                if (res.data.flag) {
                    localStorage.setItem("forgotEmail", forgotEmail)
                    navigate("/resetpass")
                }
                else {
                    setChangeCom(false)
                }
            })
            .catch((err) => {
                console.log(err);
            })
    })

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">

                <h2 className="text-2xl font-semibold text-center mb-6">
                    Forgot Password
                </h2>

                {changeCom ? (
                    <div className="flex flex-col gap-4">

                        <input
                            type="text"
                            placeholder="Enter your OTP"
                            className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                            onChange={(e) => setOtp(e.target.value)}
                            value={otp}
                        />

                        <button
                            onClick={handleSubmit}
                            className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
                        >
                            Verify OTP
                        </button>

                    </div>
                ) : (
                    <div className="flex flex-col gap-4">

                        <input
                            type="text"
                            placeholder="Enter your email"
                            className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                            value={forgotEmail}
                            onChange={(e) => setForgotEmail(e.target.value)}
                        />

                        <button
                            onClick={handleSend}
                            className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
                        >
                            Send OTP
                        </button>

                    </div>
                )}

            </div>
        </div>
    )
}

export default Forgotpass