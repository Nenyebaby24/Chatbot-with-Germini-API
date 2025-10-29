import React from "react";
import Chatbot from "./Chatbot";
import  "./Chatbot.css";
import "./App.css";

function App() {
  return (
    <div className="chatbot-container">
      <div className="chatbot-header">🤖 Gemini Chatbot</div>
      <Chatbot />
    </div>
  );
}

export default App;

