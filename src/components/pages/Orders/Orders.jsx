import React, { useState } from "react";
import orderImg from "../../../assets/image/hasan1.jpg";

const Orders = () => {
  const orders = [
    { _id: 1, orderImg: orderImg, status: "pending" },
    { _id: 2, orderImg: orderImg, status: "processing" },
    { _id: 3, orderImg: orderImg, status: "delivered" },
    { _id: 4, orderImg: orderImg, status: "pending" },
    { _id: 5, orderImg: orderImg, status: "pending" },
    { _id: 6, orderImg: orderImg, status: "processing" },
    { _id: 7, orderImg: orderImg, status: "delivered" },
    { _id: 8, orderImg: orderImg, status: "pending" },
    { _id: 9, orderImg: orderImg, status: "processing" },
    { _id: 10, orderImg: orderImg, status: "failed" },
    { _id: 11, orderImg: orderImg, status: "pending" },
    { _id: 12, orderImg: orderImg, status: "delivered" },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentOrders = orders.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(orders.length / itemsPerPage);

  const totalOrder = orders.length;

  return (
    <div className="w-full h-auto lg:h-screen py-5">
      <div className=" mb-2 border-b pb-2">
        <h2 className="text-2xl text-center font-semibold text-gray-800">
          My Orders
        </h2>
        <span className="font-semibold pl-3 text-gray-800 text-xl">
          Total Order: {totalOrder}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {currentOrders.map((order, index) => (
          <div
            key={order._id}
            className="bg-gray-50 hover:bg-gray-100 transition border rounded-xl shadow-sm p-2 flex flex-col items-center gap-4"
          >
            <div className="w-20 h-20">
              <img
                src={order.orderImg}
                alt={`Order ${order._id}`}
                className="w-full h-full object-cover rounded-lg border"
              />
            </div>
            <div className="flex flex-col justify-center w-full">
              <h3 className="text-gray-800 font-semibold text-lg">
                Order no: {indexOfFirst + index + 1}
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
              <div className="mt-2 flex gap-2">
                <button className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md transition">
                  View
                </button>
                <button className="text-sm bg-gray-300 hover:bg-gray-400 text-gray-800 px-3 py-1 rounded-md transition">
                  Invoice
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            className="px-3 py-1 rounded-md bg-gray-300 hover:bg-gray-400 transition"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx + 1}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-3 py-1 rounded-md transition ${
                currentPage === idx + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {idx + 1}
            </button>
          ))}
          <button
            onClick={() =>
              setCurrentPage(prev => Math.min(prev + 1, totalPages))
            }
            className="px-3 py-1 rounded-md bg-gray-300 hover:bg-gray-400 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Orders;
