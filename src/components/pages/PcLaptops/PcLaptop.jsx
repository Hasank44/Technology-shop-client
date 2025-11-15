import { Cart } from "@/context/CartProvider";
import { Product } from "@/context/ProductProvider";
import React, { useContext, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const PcLaptop = () => {
const { addToCart } = useContext(Cart);
const { loading } = useContext(Product);
const { products } = useSelector(store=> store.products);
const phoneProducts = useMemo(() => {
  return products.filter((product) => product.category === "pc-laptop");
}, [products]);

const [search, setSearch] = useState("");
const [sort, setSort] = useState("");
const [visibleCount, setVisibleCount] = useState(10);
const handleSearch = (e) => setSearch(e.target.value.toLowerCase());
const handleSort = (e) => setSort(e.target.value);

const filtered = useMemo(() => {
  return phoneProducts
    .filter((p) => p.name?.toLowerCase().includes(search))
    .sort((a, b) => {
      if (sort === "high") return b.price - a.price;
      if (sort === "low") return a.price - b.price;
      if (sort === "new") return new Date(b.createdAt) - new Date(a.createdAt);
      if (sort === "old") return new Date(a.createdAt) - new Date(b.createdAt);
      return 0;
    })
    .slice(0, visibleCount);
}, [phoneProducts, search, sort, visibleCount]);

  return (
    <div className="w-full h-auto mx-auto px-1 py-3 sm:p-4 bg-gray-100">
      <div className="w-full flex flex-row items-center justify-between gap-0 sm:gap-3 mb-5">
        <input
          type="search"
          placeholder="🔍 Search the best..."
          value={search}
          onChange={handleSearch}
          className=" sm:w-[40%] md:w-[35%] px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400"
        />

        <select
          onChange={handleSort}
          className="w-[25%] sm:w-[15%] lg:w-[10%] px-1 py-1 border text-sm border-gray-300 rounded-lg focus:ring-0"
        >
          <option value="">Sort by</option>
          <option value="high">Price: High → Low</option>
          <option value="low">Price: Low → High</option>
          <option value="new">Date: New → Old</option>
          <option value="old">Date: Old → New</option>
        </select>
      </div>
      {loading ? (
          <div className="text-center py-20 text-gray-500">Loading products...</div>
        ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-500">No products found.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1 sm:gap-3">
        {filtered.map((product) => (
          <div
            key={product._id}
            className="border rounded-2xl shadow-md hover:shadow-xl transition px-1 py-2 sm:p-3 flex flex-col bg-white"
          >
            <Link to={`/products/product/${product._id}`}>
              <img
                src={product.imageUrl[0].url}
                alt={product.name}
                className="rounded-xl h-30 sm:h-48 w-full object-cover"
              />
            </Link>
            <div className="mt-1 flex-1 flex flex-col">
              <h2 className="text-sm sm:text-[15px] font-semibold text-gray-900">
                {product.name}
              </h2>
              <p className="text-gray-500 text-sm grow">
                {product.description}
              </p>
              <p className="text-[18px] font-bold text-orange-600 mt-2 items-center">
                        ${product.price} <span className="text-[10px] sm:text-[12px] lg:text-[15px] text-gray-700">-{product.discount} <del> ${ product.netPrice }</del></span>
              </p>
              <div className="flex justify-between mt-2">
                <button
                  onClick={()=> addToCart(product?._id)}
                  className="bg-gray-800 text-sm text-white px-1 sm:px-2 py-1 rounded-lg hover:bg-gray-700 transition">
                  Add to Cart
                </button>
                <button className="bg-blue-600 text-white px-2 py-1 rounded-lg hover:bg-blue-700 transition">
                  Buy
                </button>
              </div>
            </div>
          </div>
        ))}
        </div>
      )}
      {visibleCount < filtered.length && (
        <div className="text-center mt-3">
          <button
            onClick={() => setVisibleCount(visibleCount + 10)}
            className="px-3 py-1 bg-gray-600 text-white rounded-full shadow hover:bg-blue-700 transition"
          >
            See More
          </button>
        </div>
      )}
    </div>
  );
};

export default PcLaptop;