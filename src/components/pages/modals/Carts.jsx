import React, { useContext } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { Cart } from "@/context/CartProvider";

const Carts = ({ isModalOpen, setModalIsOpen }) => {

  const { carts } = useSelector(store => store.carts);
  const { deleteCart, updateCart } = useContext(Cart);

  return (
    <div className="absolute right-0 sm:right-5 mt-2">
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="w-80 bg-white shadow-2xl rounded-2xl overflow-hidden z-40"
          >
            <div className="flex justify-between items-center bg-amber-600 px-4 py-3 text-white font-semibold">
              <span>My Cart</span>
              <button onClick={() => setModalIsOpen(!isModalOpen)}>
                <X size={20} />
              </button>
            </div>
            <div
              className={`max-h-[350px] overflow-y-auto ${
                carts?.items?.length > 10
                  ? "scrollbar-thin scrollbar-thumb-gray-400"
                  : ""
              }`}
            >
              {carts?.items?.length === 0 || !carts?.items ? (
                <p className="text-center text-gray-500 py-6">
                  Your cart is empty 🛒
                </p>
              ) : (
                carts?.items?.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between px-4 py-3 border-b hover:bg-gray-100 transition"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-sm font-semibold text-gray-800">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-500">
                          Price: ${item.price}
                        </p>
                      </div>
                      <div className="text-xl ml-2">
                        <span>{item.quantity}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col space-y-1.5">
                        <button className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded-md">
                          Buy
                        </button>
                        <span className="flex space-x-1.5">
                          <button
                            onClick={() => updateCart(item.productId._id, "decrement")}
                          className="text-xs bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded-md"
                        >
                          {item.quantity > 0 && "−"}
                        </button>
                        <button
                          onClick={() => updateCart(item.productId._id, "increment")}
                          className="text-xs bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded-md"
                        >
                          {item.quantity > 0 && "+"}
                        </button>
                        </span>
                      </div>

                      <button
                        onClick={() => deleteCart(item.productId._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {carts?.items?.length > 0 && (
              <div className="px-2 py-3 bg-gray-50 flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  Total Items: {carts.items.length}
                </span>
                <span className="text-sm text-gray-600">
                  Total Price: ${carts.totalPrice}
                </span>
                <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Carts;
