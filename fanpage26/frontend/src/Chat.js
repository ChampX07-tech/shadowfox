import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const user = localStorage.getItem("user") || "Guest";
  const bottomRef = useRef();

  // Load old messages from backend
  useEffect(() => {
    socket.on("loadMessages", (msgs) => {
      setMessages(msgs);
    });

    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off();
    };
  }, []);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!text.trim()) return;

    const msg = {
      user,
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    socket.emit("sendMessage", msg);
    setText("");
  };

  return (
    <div className="chat-container">
      <h2>🔥 CSK Fan Chat</h2>

      <div className="chat-box">
        {messages.map((m, i) => (
          <div
            key={i}
            className={m.user === user ? "my-msg" : "other-msg"}
          >
            <span className="user">{m.user}</span>
            <p>{m.text}</p>
            <span className="time">{m.time}</span>
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      <div className="chat-input">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
        />
        <button onClick={sendMessage}>Send 🚀</button>
      </div>
    </div>
  );
}

export default Chat;