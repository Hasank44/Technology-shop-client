import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const Chat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    const sendMessage = async () => {
        if (!input.trim()) return;
        const userMsg = { from: "user", text: input };
        setMessages([...messages, userMsg]);
        setInput("");
        try {
            const res = await axios.post("https://your-backend-url.com/api/chat", {
                message: input,
            });

            const botMsg = { from: "bot", text: res.data.reply };
            setMessages((prev) => [...prev, botMsg]);
        } catch (err) {
            console.error(err);
        };
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {!isOpen && (
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="bg-blue-600 text-white rounded-full p-4 shadow-xl"
                >
                    💬
                </motion.button>
            )}

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-80 h-96 bg-white shadow-2xl rounded-2xl flex flex-col overflow-hidden"
                >
                    <div className="bg-blue-600 text-white p-3 flex justify-between items-center">
                        <h3 className="font-semibold">Live Support</h3>
                        <button onClick={() => setIsOpen(false)}>✖️</button>
                    </div>
                    <div className="flex-1 p-3 overflow-y-auto space-y-2">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`p-2 rounded-xl max-w-[75%] ${msg.from === "user"
                                        ? "bg-blue-500 text-white self-end ml-auto"
                                        : "bg-gray-200 text-gray-900"
                                    }`}
                            >
                                {msg.text}
                            </div>
                        ))}
                    </div>
                    <div className="p-3 border-t flex gap-2">
                        <input
                            type="text"
                            className="flex-1 border rounded-lg p-2 text-sm focus:outline-none"
                            placeholder="Type your message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                        />
                        <button
                            onClick={sendMessage}
                            className="bg-blue-600 text-white px-4 rounded-lg"
                        >
                            Send
                        </button>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default Chat;
