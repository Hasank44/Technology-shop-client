import React, { useState } from "react";
import proImg from "../../../assets/image/hasan1.jpg";
import { useDispatch, useSelector } from "react-redux";
import userLogo from "../../../assets/image/user.png";
import axios from "axios";
import { setUser } from "@/redux/userSlice";
import { useMessage } from "@/context/MessageProvider";
import { useNavigate } from "react-router";

const Profile = () => {
  const message = useMessage();
  const [activeTab, setActiveTab] = useState("profile");
  const navigate = useNavigate();
  const { user } = useSelector(store => store.user);

  const orders = [
    { _id: 1, orderImg: proImg, status: "pending" },
    { _id: 2, orderImg: proImg, status: "processing" },
    { _id: 3, orderImg: proImg, status: "delivered" },
    { _id: 4, orderImg: proImg, status: "pending" },
    { _id: 5, orderImg: proImg, status: "pending" },
    { _id: 6, orderImg: proImg, status: "processing" },
    { _id: 7, orderImg: proImg, status: "delivered" },
    { _id: 8, orderImg: proImg, status: "pending" },
    { _id: 9, orderImg: proImg, status: "processing" },
    { _id: 10, orderImg: proImg, status: "failed" },
  ];
  
  const [file, setFile] = useState(null);
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    profilePic: user?.profilePic || userLogo,
    phoneNumber: user?.phoneNumber || "",
    address: user?.address || "",
    city: user?.city || "",
    zipCode: user?.zipCode || "",
    createdAt: user?.createdAt || "",
  });

  const [isChanged, setIsChanged] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    setIsChanged(true);
  };

  const handleFileChange = e => {
    const file = e.target.files[0];
    if (file) {
      setFile(file);
      setFormData(prev => ({
        ...prev,
        profilePic: URL.createObjectURL(file),
      }));
      setIsChanged(true);
    }
  };

  const api_url = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('accessToken');
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append('firstName', formData.firstName);
    data.append('lastName', formData.lastName);
    data.append('email', formData.email);
    data.append('phoneNumber', formData.phoneNumber);
    data.append('address', formData.address);
    data.append('city', formData.city);
    data.append('zipCode', formData.zipCode);
    if (file) {
      data.append('file', file);
    };
    try {
      const response = await axios.put(`${api_url}/v1/users/user/update/me`, data, {
      headers: {
        Authorization: token,
        'Content-Type' : 'multipart/form-data'
      }
      });
      dispatch(setUser(response.data.result));
      message.success(response.data.message)
    setIsChanged(false);
    } catch (error) {
      if (error.response?.data?.message === "Authorization header missing or invalid") {
        dispatch(setUser(null));
      };
      message.error(error?.response?.data?.message);
    };
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center py-5">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row gap-8">
          <div className="sm:w-[30%] flex flex-col items-center text-center border-b sm:border-b-0 sm:border-r border-gray-200 pb-6 sm:pb-0">
            <div>
              <img
                src={formData?.profilePic}
                alt="Profile"
                className="w-28 h-28 object-cover rounded-full border-4 border-blue-500 shadow-md cursor-pointer hover:scale-105 transition-transform duration-300"
              />
              <span className="ml-2">
                {user?.isVerified === true ? (
                  <span className="inline-flex items-center gap-1 text-green-600 bg-green-100 px-2 py-1 rounded-full text-sm font-medium">
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-red-600 bg-red-100 px-2 py-1 rounded-full text-sm font-medium">
                    Not Verified
                    </span>
                )}
              </span>
            </div>
            <h2 className="text-xl font-semibold mt-3">
              {formData.firstName} {formData.lastName}
            </h2>
            <p className="text-gray-500 text-sm">{formData.email}</p>

            {
              user !== null ? 
                <form className="mt-4 w-full text-center">
              <label
                htmlFor="profileImage"
                className="block w-40 mx-auto text-sm font-medium text-gray-900 mb-2 bg-pink-400 cursor-pointer py-2 rounded-md text-center hover:bg-pink-500 transition"
              >
                Change Profile
              </label>
              <input
                id="profileImage"
                name="file"
                type="file"
                onChange={handleFileChange}
                className="hidden"
              />
                </form> : 
                <button
                  onClick={()=> navigate('/user/login')}
                  className="block w-40 mx-auto text-sm font-medium text-gray-900 mb-2 bg-pink-400 cursor-pointer py-2 rounded-md text-center hover:bg-pink-500 transition"
                >
                  Login
              </button>
            }
          </div>
          <div className="sm:w-[70%] w-full">
            <div className="flex justify-start gap-6 border-b border-gray-300 mb-6">
              <button
                onClick={() => setActiveTab("profile")}
                className={`pb-2 font-semibold ${
                  activeTab === "profile"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab("orders")}
                className={`pb-2 font-semibold ${
                  activeTab === "orders"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Orders
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto pr-2">
              {activeTab === "profile" && (
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {[
                    { label: "First Name", name: "firstName", type: "text" },
                    { label: "Last Name", name: "lastName", type: "text" },
                    { label: "Email", name: "email", type: "email" },
                    { label: "Phone Number", name: "phoneNumber", type: "text"},
                    { label: "Address", name: "address", type: "text" },
                    { label: "City", name: "city", type: "text" },
                    { label: "Zip Code", name: "zipCode", type: "text" },
                  ].map(field => (
                    <div key={field.name}>
                      <label
                        htmlFor={field.name}
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        id={field.name}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                  ))}
                  <div>
                    <label
                      htmlFor="createdAt"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Joined
                    </label>
                    <input
                      type="text"
                      id="createdAt"
                      value={new Date(formData.createdAt).toLocaleString()}
                      readOnly
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  {isChanged && (
                    <div className="sm:col-span-2 flex justify-end mt-4">
                      <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg shadow-md transition duration-300"
                      >
                        Save Changes
                      </button>
                    </div>
                  )}
                </form>
              )}

              {activeTab === "orders" && (
                <div>
                  <div className="flex justify-between">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-5 border-b pb-2">
                      My Orders
                    </h2>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-5 border-b pb-2">
                      Delivered:{" "}
                      {
                        orders.filter(order => order.status === "delivered")
                          .length
                      }
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {orders.map((order, index) => (
                      <div
                        key={order._id}
                        className="bg-gray-50 hover:bg-gray-100 transition border rounded-xl shadow-sm p-4 flex flex-col items-center sm:items-start gap-4"
                      >
                        <div className="w-20 h-20 shrink-0">
                          <img
                            src={order.orderImg}
                            alt={`Order ${order._id}`}
                            className="w-full h-full object-cover rounded-lg border"
                          />
                        </div>
                        <div className="flex flex-col justify-center w-full">
                          <h3 className="text-gray-800 font-semibold text-lg">
                            Order no: {index + 1}
                          </h3>
                          <p
                            className={`capitalize mt-1 font-medium ${
                              order.status === "delivered"
                                ? "text-green-600"
                                : order.status === "processing"
                                ? "text-blue-600"
                                : order.status === "pending"
                                ? "text-yellow-600"
                                : order.status === "failed"
                                ? "text-red-600"
                                : "text-gray-800"
                            }`}
                          >
                            {order.status}
                          </p>
                          <div className="mt-3 flex gap-2">
                            <button className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition">
                              View
                            </button>
                            <button className="text-sm bg-gray-300 hover:bg-gray-400 text-gray-800 px-3 py-1.5 rounded-md transition">
                              Invoice
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
