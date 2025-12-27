import { useEffect, useState } from "react";

export default function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // Load messages from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("chatMessages")) || [];
    setMessages(saved);
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  const sendMessage = () => {
    if (!message || !username) return;

    const newMessage = {
      user: username,
      text: message,
      time: new Date().toLocaleTimeString(),
    };

    setMessages([...messages, newMessage]);
    setMessage("");
  };

  return (
    <div className="chat-container">
      <h2>💬 React Chat App</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div key={index} className="chat-message">
            <strong>{msg.user}</strong>: {msg.text}
            <span className="time">{msg.time}</span>
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
