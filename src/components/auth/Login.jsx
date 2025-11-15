import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authImg from '../../assets/image/Authentication.svg';
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useDispatch } from 'react-redux';
import api from 'axios';
import { setUser } from '@/redux/userSlice';
import { useMessage } from '@/context/MessageProvider';


const Login = () => {
  const message = useMessage();
  const disPatch = useDispatch();
    const [open, setOpen] = useState(false);
    const showPass = () => {
        setOpen(!open);
    };

  const api_url = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    try {
      const response = await api.post(`${api_url}/v1/users/login`, {
        email,
        password,
      });
      const token = response.data.accessToken;
      const refToken = response.data.accessToken;
      localStorage.setItem('accessToken', token);
      localStorage.setItem('refreshToken', refToken);
      const user = response.data.result;
      disPatch(setUser(user));
      message.success('Login success')
      setTimeout(() => {
        setFormData({
          email: '',
          password: '',
        });
        navigate('/');
      }, 1500);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || 'Server busy please try to login.';
      message.error(errorMessage);
    };
  };

  return (
    <div className="h-auto w-full py-5 items-center justify-center bg-gray-100 block md:flex">
      <img src={authImg} alt="Authentication illustration" className="w-[45%] mx-auto h-auto" />
      <div className="max-w-md w-full bg-white p-5 mx-auto rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-5">Login Account</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border text-gray-900 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
             <div className='flex relative items-center'>
              <input
              type={open ? 'text':'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border text-gray-900 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span onClick={showPass} className=' absolute p-2.5 right-0 text-xl'>{ open ? <IoMdEyeOff /> : <IoMdEye /> }</span>
            </div>
          </div>
          <div>
            <button
            onClick={()=> navigate('/forget/password')}
            className='cursor-pointer text-blue-700 hover:text-blue-600'
            >
              Forget Password
            </button>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
          >
            Login
          </button>
        </form>
        <div className="text-gray-900 my-3.5">
          Don’t have an account?{''}
          <Link
            to="/user/register"
            className="text-blue-700 pl-1.5 hover:underline hover:text-blue-800"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;