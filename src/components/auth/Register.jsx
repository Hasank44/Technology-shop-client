import React, { useState } from 'react';
import authImg from '../../assets/image/Authentication.svg';
import { Link, useNavigate } from 'react-router-dom';
import { IoMdEye ,IoMdEyeOff} from "react-icons/io";
import api from 'axios';
import { useMessage } from '@/context/MessageProvider';

const Register = () => {
  const message = useMessage();
    const [open, setOpen] = useState(false);
    const showPass = () => {
         setOpen(!open);
    };

  const api_url = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
    const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password } = formData;
      try {
        setLoading(true)
        const response = await api.post(`${api_url}/v1/users/register`, {
        firstName,
        lastName,
        email,
        password
      });
      message.success(response.data.message);
      setTimeout(()=>{
        navigate('/user/verify');
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          password: ""
        });
      }, 1500);
      e.target.reset();
    } catch (error) {
      const errorMessage =
        error.response.data.message || 'An error occurred during registration.';
        message.error(errorMessage);
      } finally{
          setLoading(false);
      };
    };

  return (
    <div className="h-auto w-full py-5 items-center justify-center bg-gray-100 block md:flex">
      <img src={authImg} alt="Authentication" className="w-[45%] mx-auto h-auto" />
      <div className="max-w-md w-full bg-white p-5 mx-auto rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-5">Create Account</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-2">
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border text-gray-900 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
                  
          <div className="space-y-2">
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border text-gray-900 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
          >
            {loading ? 'Please Wait' : 'Register'}
          </button>
        </form>
        <div className="text-gray-900 my-3.5">
          Already have an account?{''}
          <Link
            to="/user/login"
            className="text-blue-700 pl-1.5 hover:underline hover:text-blue-800"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;