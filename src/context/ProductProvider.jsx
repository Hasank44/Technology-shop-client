import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'
import { useMessage } from './MessageProvider';
import { useDispatch } from 'react-redux';
import { setProducts } from '@/redux/productSlice';
export const Product = createContext();
const ProductProvider = ({ children }) => {
  const message = useMessage();
  
  const api_url = import.meta.env.VITE_API_URL;
  const [loading, setLoading] = useState(false);
  const disPatch = useDispatch();
    
  // Fetch all products from the API
  const allProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${api_url}/v1/products`);
      if (response.data.result) {
        disPatch(setProducts(response.data.result));
      };
    } catch (error) {
      message.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    allProducts();
  }, []);

  // Context value to be provided to consumers
  const value = {
    loading,
  };
  return (
    <Product.Provider value={value}>
      {children}
    </Product.Provider>
  );
};

export default ProductProvider