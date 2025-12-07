import React, { useState } from 'react'
import api from '../api/api'
import { useDispatch } from 'react-redux'
import { setToken } from '../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'
import { LuUserRound } from "react-icons/lu";
import { TbLockPassword } from 'react-icons/tb'

export default function Login() {
  const [email, setEmail] = useState('eve.holt@reqres.in')
  const [password, setPassword] = useState('cityslicka')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const dispatch = useDispatch()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true); setError(null)
    try {
      const res = await api.post('/login', { email, password })
      dispatch(setToken(res.data.token))
      nav('/')
    } catch (err) {
      setError('Login failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form className='card small bg-white shadow-lg p-8 rounded-2xl w-full max-w-md' onSubmit={submit}>
        {/* <h2 className="text-2xl font-bold mb-6 text-center">Login</h2> */}


        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}
        <div className="mb-4 flex items-center gap-1 border border-gray-300 rounded-xs p-2">
          <LuUserRound size={20} className='ml-0.5' />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full focus:outline-0 focus:bg-[#e7f1fe]"
            required
          />
        </div>


        <div className="mb-6 flex items-center gap-1 border border-gray-300 rounded-xs p-2">
          <TbLockPassword size={20} className='ml-0.5' />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full focus:outline-0 focus:bg-[#e7f1fe]"
            required
          />
        </div>
        <div className='flex items-center gap-1.5'>
          <input id='checkbox' type="checkbox" defaultChecked={true} className='w-4 h-4' />
          <label className='text-sm' htmlFor="checkbox">Remember me</label>
        </div>
        <button
          type="submit"
          className="w-full bg-[#0693fd] text-white p-3 rounded-xs hover:bg-[#0693fd]/80 transition cursor-pointer my-5"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  )
}
