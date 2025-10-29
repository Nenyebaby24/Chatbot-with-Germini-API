import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import "./Chatbot.css";

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Make sure your .env file contains: VITE_GEMINI_API_KEY=your_api_key_here
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

  // ✅ Use the latest model available
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const handleSend = async () => {
    if (!input.trim()) return;

    const newUserMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");
    setLoading(true);

    try {
      const result = await model.generateContent(input);
      const response = result.response.text();

      const newAIMessage = { role: "assistant", text: response };
      setMessages((prev) => [...prev, newAIMessage]);
    } catch (error) {
      console.error("❌ Error:", error);
      const errorMessage = {
        role: "assistant",
        text: "⚠️ Sorry, I couldn’t fetch a response. Please check your API key or internet connection.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <h2 className="chat-title">💬 Gemini Chatbot</h2>
      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.role === "assistant" ? "bot" : "user"}`}
          >
            <strong>{msg.role === "assistant" ? "Gemini: " : "You: "}</strong>
            {msg.text}
          </div>
        ))}

        {loading && <p className="loading">Thinking...</p>}
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          placeholder="Type your message..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  );
};

export default Chatbot;




