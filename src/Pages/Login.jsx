import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { AppContext } from '../Context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from "react-icons/fa"

const Login = () => {

  const {backendUrl, token, setToken} = useContext(AppContext)
  const navigate = useNavigate()

  const [state,setState] = useState('Sign up')

  const [email,setEmail] = useState('')
  const [password,setPasword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [name,setName] = useState('')

  const onSubmitHandler = async (event) =>{
    
    event.preventDefault() //this stops the reloading the page

    try {
      // if the new user then register api from backend was called or else call login api from backend 
      // for this we use axios library
      if (state === 'Sign up') {

        // hear we send email and password to backend to generate token for the new user

        const {data} = await axios.post(backendUrl + '/api/user/register',{name,password,email})
        if (data.success) { // if the emali and password is correct token is generted
          localStorage.setItem('token',data.token) //when user came next time this token is stored in the localstorage
          setToken(data.token)
        } else {
          toast.error(data.message) //it generate alert message for user when they enter invalid data
        }

      } else {

        // hear we send email and password to backend to generate token for the old user

        const {data} = await axios.post(backendUrl + '/api/user/login',{password,email})
        if (data.success) { // if the emali and password is correct token is generted
          localStorage.setItem('token',data.token) //user can use the already genareded token for login
          setToken(data.token)
        } else {
          toast.error(data.message) //it generate alert message for user when they enter invalid data
        }

      }

    } catch (error) {
        toast.error(error.message)
    }
  }
  console.log(email);
  useEffect(()=>{ // it is used to redirect to home page when user has token

    if (token) {
      navigate('/my-profile')
    }

  },[token]) // when token is upadated user navigate to home page

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-gray-600 text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>{state === 'Sign up' ? 'Create Account':'Login'}</p>
        <p>Please {state === 'Sign up' ? 'sign up':'log in'} to book appointment</p>
        {
          state === "Sign up" &&
          <div className='w-full'>
            <p>Full Name</p>
            <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="text"onChange={(e)=>setName(e.target.value)} value={name}  required/>
          </div>
        }
        <div className='w-full'>
          <p>Email</p>
          <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="email"onChange={(e)=>setEmail(e.target.value)} value={email}  required/>
        </div>
        <div className='w-full'>
          <p>Password</p>
          <div className='relative'>
            <input className='border border-zinc-300 rounded w-full p-2 mt-1' type={showPassword ? "text" : "password"} onChange={(e)=>setPasword(e.target.value)} value={password} required />
            <span
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide Password" : "Show Password"}
                className='absolute right-3 top-1/2 translate-y-[-30%] cursor-pointer text-gray-500'
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        </div>
        <button type='submit' className='bg-primary text-white w-full py-2 rounded-md text-base'>{state === 'Sign up' ? 'Create Account':'Login'}</button>
        {
          state === "Sign up" 
          ? <p>Already have an account?<span onClick={()=>setState('Login')}  className='text-primary underline cursor-pointer'>Login here</span> </p> : 
          <p>Create an new account? <span onClick={()=>setState('Sign up')} className='text-primary underline cursor-pointer'>click here</span></p>
        }
      </div>
    </form>
  )
}

export default Login
