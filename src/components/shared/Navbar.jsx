import React, { useState } from "react";
import { MdAccountCircle, MdMenuOpen, MdOutlineClose } from "react-icons/md";
import Sidebar from "./Sidebar";
import { Link, useNavigate } from "react-router";
import { PiShoppingCartFill } from "react-icons/pi";
import logo from "../../assets/image/TECNOlogyshop.png";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "@/redux/userSlice";
import { CiLogout } from "react-icons/ci";
import Carts from "../pages/modals/Carts";
import { useMessage } from "@/context/MessageProvider";

const Navbar = () => {
  const message = useMessage();
  const navigate = useNavigate();
  const api_url = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("accessToken");
  // const user = true;

  // isOpen, setIsOpen
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => {
    setIsOpen(!isOpen);
  };

  // logout
  const { user } = useSelector(store => store.user);
  const { carts } = useSelector(store => store.carts);
  const id = user?._id ? user._id : 'user';
  const disPatch = useDispatch();
  const logout = async () => {
    try {
      const response = await axios.post(
        `${api_url}/v1/users/logout`,
        {},
        {
          headers: {
            Authorization: token,
          },
        }
      );
      message.success(response.data.message)
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      disPatch(setUser(null));
      navigate('/')
    } catch (error) {
        if (error.response?.data?.message === "Authorization header missing or invalid") {
          disPatch(setUser(null));
      };
    };
  };

  // cart
  const [isModalOpen, setModalIsOpen] = useState(false);
  const toggleModal = () => {
    setModalIsOpen(!isModalOpen);
  };

  const cartLength = carts?.items?.length;

  return (
    <nav className="w-full h-auto sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container w-full h-12 mx-auto px-4 py-2 flex items-center justify-between">
        <Link to={"/"} className="flex items-center gap-2">
          <img src={logo} alt="logo" className="w-12 h-auto" />
          <h1 className="font-semibold">
            <b className="text-xl font-bold bg-linear-to-tr from-amber-900 to-amber-600 bg-clip-text text-transparent">
              TECH
            </b>{" "}
            Shop
          </h1>
        </Link>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to={"/products"}
                  className="bg-gray-700 hover:bg-gray-800 text-white text-sm font-medium px-3 py-1.5 rounded-md transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
                >
                  Products
                </Link>
                <abbr title="Logout">
                  <CiLogout
                    onClick={logout}
                    className="cursor-pointer text-[30px] md:text-[25px] font-extrabold text-gray-900 hover:text-red-500 transition-colors duration-200"
                  />
                </abbr>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to={"/user/login"}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-1.5 py-1 rounded-md cursor-pointer"
                >
                  Login
                </Link>
                <Link
                  to={"/user/register"}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-1.5 py-1 rounded-md cursor-pointer"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleModal}
              className="relative flex items-center justify-center"
            >
              <PiShoppingCartFill className="cursor-pointer text-[30px] md:text-[25px]" />
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs font-semibold w-4 h-5 flex items-center justify-center rounded-full">
                {cartLength || 0}
              </span>
            </button>
            <Link to={`/user/profile/${id}`}>
              <MdAccountCircle className="cursor-pointer text-[30px] md:text-[25px]" />
            </Link>
          </div>
          <div className="flex items-center cursor-pointer">
            {isOpen ? (
              <MdOutlineClose
                onClick={toggle}
                className="text-[30px] md:text-[25px] cursor-pointer"
              />
            ) : (
              <MdMenuOpen
                onClick={toggle}
                className="text-[30px] md:text-[25px] cursor-pointer"
              />
            )}
          </div>
        </div>
      </div>
      <div
        className={`absolute left-0 top-12 h-screen z-40 shadow-lg transition-transform duration-400 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} user={user} logout={logout} />
      </div>
      <Carts isModalOpen={isModalOpen} setModalIsOpen={setModalIsOpen} />
    </nav>
  );
};

export default Navbar;
