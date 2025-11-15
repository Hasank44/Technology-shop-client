import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
const MessageContext = createContext();

export const MessageProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const showMessage = useCallback((type, text) => {
    const id = Date.now();
    setMessages((prev) => [...prev, { id, type, text }]);
    setTimeout(() => {
      setMessages((prev) => prev.filter((msg) => msg.id !== id));
    }, 5000);
  }, []);
  const message = {
    success: (text) => showMessage("success", text),
    error: (text) => showMessage("error", text),
    pending: (text) => showMessage("pending", text),
    progress: (text) => showMessage("progress", text),
  };
  const getStyle = (type) => {
    switch (type) {
      case "success":
        return "bg-green-500 text-white";
      case "error":
        return "bg-red-500 text-white";
      case "pending":
        return "bg-yellow-400 text-black";
      case "progress":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  };

  return (
    <MessageContext.Provider value={message}>
      {children}
      <div className="fixed top-3 right-3 flex flex-col gap-3 z-9999">
        {messages.map((msg) => (
          <Toast key={msg.id} type={msg.type} text={msg.text} getStyle={getStyle} />
        ))}
      </div>
    </MessageContext.Provider>
  );
};

const Toast = ({ type, text, getStyle }) => {
  const [progress, setProgress] = useState(100);
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev > 0 ? prev - 2 : 0));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`relative overflow-hidden px-8 py-2 rounded-lg shadow-lg transform transition-all duration-300 ease-in-out opacity-100 scale-100 ${getStyle(
        type
      )}`}
      style={{
        animation: "fadeIn 0.3s ease-in-out",
      }}
    >
      <div>{text}</div>
      <div
        className="absolute bottom-0 left-0 h-[3px] bg-white/60 transition-all duration-100"
        style={{ width: `${progress}%`}}
      ></div>
    </div>
  );
};
export const useMessage = () => useContext(MessageContext);