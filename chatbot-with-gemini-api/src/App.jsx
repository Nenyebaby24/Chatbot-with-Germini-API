import React from "react";
import Chatbot from "./Chatbot";
import "./Chatbot.css";
import "./App.css";

function App() {
  return (
    <>
      {/* BACK TO PORTFOLIO BUTTON */}
      <a
        href="https://portfolio-ten-virid-57.vercel.app/" // <-- replace with your actual portfolio URL
        style={{
          display: "inline-block",
          margin: "20px",
          fontSize: "18px",
          fontWeight: "bold",
          textDecoration: "none",
          color: "#333",
        }}
      >
        ← Back to Portfolio
      </a>

      <div className="chatbot-container">
        <div className="chatbot-header">🤖 Gemini Chatbot</div>
        <Chatbot />
      </div>
    </>
  );
}

export default App;

