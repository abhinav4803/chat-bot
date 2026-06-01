import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    // Add user message
    setChat((prev) => [
      ...prev,
      {
        type: "user",
        text: message,
      },
    ]);

    const userMessage = message;

    setMessage("");

    // API call
    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        message: userMessage,
      }),
    });

    const data = await res.json();

    // Add bot response
    setChat((prev) => [
      ...prev,
      {
        type: "bot",
        text: data.reply,
      },
    ]);
  };

  return (
    <div className="container">
      <div className="chat-box">
        <h1>AI Chatbot</h1>

        <div className="messages">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={msg.type === "user" ? "user-message" : "bot-message"}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="input-area">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default App;
