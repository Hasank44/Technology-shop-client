import { useMessage } from "@/context/MessageProvider";
import { setUser } from "@/redux/userSlice";
import axios from "axios";
import React, { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

const Setting = () => {
  const message = useMessage();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const toggleVisibility = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const api_url = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('accessToken');
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${api_url}/v1/users/user/password/change`, formData, {
      headers: {
        Authorization: token
      }
    });
      message.success(response.data.message);
    } catch (error) {
      const errorMessage =
        error.response.data.message || 'An error occurred during registration.';
        message.error(errorMessage);
    };
  };

  const disPatch = useDispatch();
  const forgetPassword = () => {
    disPatch(setUser(null));
    navigate('/forget/password');
  };

  return (
      <div className="w-full  h-screen bg-gray-200">
          <div className="max-w-md pt-5 rounded-2xl shadow-lg mx-auto p-6">
              <h2 className="text-center text-2xl py-3">Change Your Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="currentPassword"
            className="block text-gray-700 font-medium mb-1"
          >
            Current Password
          </label>
          <div className="flex relative items-center">
            <input
              type={showPassword.current ? "text" : "password"}
              id="currentPassword"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border text-gray-900 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span
              onClick={() => toggleVisibility("current")}
              className="absolute right-3 text-xl cursor-pointer text-gray-600 hover:text-gray-800"
            >
              {showPassword.current ? <IoMdEyeOff /> : <IoMdEye />}
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="newPassword"
            className="block text-gray-700 font-medium mb-1"
          >
            New Password
          </label>
          <div className="flex relative items-center">
            <input
              type={showPassword.new ? "text" : "password"}
              id="newPassword"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border text-gray-900 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span
              onClick={() => toggleVisibility("new")}
              className="absolute right-3 text-xl cursor-pointer text-gray-600 hover:text-gray-800"
            >
              {showPassword.new ? <IoMdEyeOff /> : <IoMdEye />}
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-gray-700 font-medium mb-1"
          >
            Confirm Password
          </label>
          <div className="flex relative items-center">
            <input
              type={showPassword.confirm ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border text-gray-900 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span
              onClick={() => toggleVisibility("confirm")}
              className="absolute right-3 text-xl cursor-pointer text-gray-600 hover:text-gray-800"
            >
              {showPassword.confirm ? <IoMdEyeOff /> : <IoMdEye />}
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 mt-4 rounded-md hover:bg-blue-700 transition-all"
        >
          Update Password
        </button>
          </form>
        <button
          onClick={forgetPassword}
          className="pt-2 text-blue-600 cursor-pointer">
            Forget Password
          </button>
        </div>
    </div>
  );
};

export default Setting;
