import { Cart } from '@/context/CartProvider';
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router';

const SingleProduct = () => {
  const { addToCart } = useContext(Cart);
  const { id } = useParams();
  const api_url = import.meta.env.VITE_API_URL;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mainImg, setMainImg] = useState(null);

  const getSingleProduct = async () => {
    try {
      const response = await axios.get(`${api_url}/v1/products/product/${id}`);
      const data = response.data.result;
      setProduct(data);
      setMainImg(data?.imageUrl?.[0]?.url);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setError("Product not found");
      setLoading(false);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, [id]);

  if (loading) return <h2 className="text-center py-10 text-xl">Loading product...</h2>;
  if (error) return <h2 className="text-center text-red-500 py-10">{error}</h2>;
  if (!product) return null;

  return (
    <div className="px-2 py-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-6 bg-gray-100">
      <div className="flex flex-col items-center">
        <div className="w-full mb-4">
          <img 
            src={mainImg}
            alt={product.name}
            className="w-full h-[300px] sm:h-[350px] md:h-[400px] object-cover rounded-xl shadow-md"
          />
        </div>
        <div className="flex gap-2 justify-start items-center overflow-x-auto w-full pb-2">
          {product?.imageUrl?.map((img) => (
            <img
              key={img.public_id}
              src={img.url}
              alt=""
              onClick={() => setMainImg(img.url)}
              className={`w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] object-cover cursor-pointer rounded border transition-all
               ${mainImg === img.url ? "border-blue-600 scale-105" : "border-gray-300"}`}
            />
          ))}
        </div>
      </div>
      <div className="space-y-3 bg-gray-200 p-4 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold">{product.name}</h2>
        <p className="text-gray-800 text-sm sm:text-base">{product.description}</p>
        <p className="text-xl sm:text-2xl font-semibold text-green-600">${product.price}</p>
        <div className="flex flex-wrap gap-4 pt-4">
          <button
            onClick={()=> addToCart(product?._id)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg w-full sm:w-auto cursor-pointer">
            Add to Cart
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg w-full sm:w-auto cursor-pointer">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
