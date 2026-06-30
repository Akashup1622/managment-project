import { useState } from "react"
import { useNavigate } from "react-router-dom"
import loginImg from "../assets/images (1).jpg"

function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-green-100 flex items-center justify-center p-4">
      <div className="bg-white border border-gray-300 flex flex-col md:flex-row w-full max-w-3xl overflow-hidden rounded-lg shadow-sm">

        {/* Left Side - Image */}
        <div className="bg-green-200 w-full md:w-1/2 flex flex-col items-center justify-center p-6">
          <img
            src={loginImg}
            alt="Student"
            className="w-36 rounded-lg object-cover"
          />
          <p className="text-green-800 font-semibold mt-3 text-sm text-center">
            Welcome to School System
          </p>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col items-center">
          <h2 className="text-green-700 font-bold text-lg mb-6">USER LOGIN</h2>

          <div className="w-full mb-3">
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="border border-gray-400 w-full px-3 py-2 text-sm"
            />
          </div>

          <div className="w-full mb-5">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="border border-gray-400 w-full px-3 py-2 text-sm"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="bg-green-600 text-white px-5 py-2 text-sm hover:bg-green-700"
            >
              Login
            </button>
            <button
              onClick={() => { setUsername(""); setPassword("") }}
              className="bg-gray-500 text-white px-5 py-2 text-sm hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>

          <p className="text-xs text-gray-400 mt-8">Version : 2025 H 1.0.3</p>
        </div>

      </div>
    </div>
  )
}

export default Login
