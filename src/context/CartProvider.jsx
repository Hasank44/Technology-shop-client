import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'
import { useMessage } from './MessageProvider';
import { useDispatch } from 'react-redux';
import { setCarts } from '@/redux/cartSlice';
import { setUser } from '@/redux/userSlice';
export const Cart = createContext();
const CartProvider = ({ children }) => {
    const message = useMessage();
    const token = localStorage.getItem("accessToken");
    const api_url = import.meta.env.VITE_API_URL;
    const [loading, setLoading] = useState(false);
    const disPatch = useDispatch();

    // Fetch all products from the API
    const getAllCarts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${api_url}/v1/carts`, {
                headers: {
                    Authorization: token
                }
            });
            disPatch(setCarts(response.data.result));
        } catch (error) {
            if (error.response?.data?.message === "Authorization header missing or invalid") {
                disPatch(setUser(null));
            };
            if (!error.response?.data?.message === "Authorization header missing or invalid") {
                message.error(error?.response?.data?.message || "failed to remove from cart")
            };
        } finally {
            setLoading(false);
        };
    };
    useEffect(() => {
        getAllCarts();
    }, []);

    // add cart function
    const addToCart = async (productId) => {
        try {
            setLoading(true);
            const response = await axios.post(`${api_url}/v1/carts/add`, { productId }, {
                headers: {
                    Authorization: token
                }
            });
            disPatch(setCarts(response.data.result));
            getAllCarts();
        } catch (error) {
            if (error.response?.data?.message === "Authorization header missing or invalid") {
                disPatch(setUser(null));
            };
            if (!error.response?.data?.message === "Authorization header missing or invalid") {
                message.error(error?.response?.data?.message || "failed to remove from cart")
            };
        } finally {
            setLoading(false);
        };
    };

    // cart update
    const updateCart = async (productId, type) => {
        try {
            await axios.put(`${api_url}/v1/carts/update`,{ productId, type },
                {
                    headers: { Authorization: token }
                }
            );
            getAllCarts();
        } catch (error) {
            if (error.response?.data?.message === "Authorization header missing or invalid") {
                disPatch(setUser(null));
            };
            if (!error.response?.data?.message === "Authorization header missing or invalid") {
                message.error(error?.response?.data?.message || "failed to remove from cart")
            };
        };
    };

    // cart delete
    const deleteCart = async (productId) => {
        try {
            await axios.delete(`${api_url}/v1/carts/delete/${productId}`, {
                headers: {
                    Authorization: token
                }
            });
            getAllCarts();
        } catch (error) {
            if (error.response?.data?.message === "Authorization header missing or invalid") {
                disPatch(setUser(null));
            };
            if (!error.response?.data?.message === "Authorization header missing or invalid") {
                message.error(error?.response?.data?.message || "failed to remove from cart");
            };
        };
    };


    const value = {
        loading,
        addToCart,
        updateCart,
        deleteCart,
    };
    return (
        <Cart.Provider value={value}>
            {children}
        </Cart.Provider>
    );
};

export default CartProvider;