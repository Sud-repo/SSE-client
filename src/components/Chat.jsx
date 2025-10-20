import React, { useEffect, useState, useRef } from "react";

function Chat({ username }) {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    const eventSource = new EventSource("http://localhost:8080/notifications/subscribe");

    eventSource.addEventListener("notification", (event) => {
      setMessages((prev) => [...prev, event.data]);
    });

    eventSource.onerror = (err) => {
      console.error("❌ SSE connection error:", err);
      eventSource.close();
    };

    return () => {
      console.log("🧹 Closing SSE connection...");
      eventSource.close();
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim()) return;
    try{
      const response = await fetch(
        `http://localhost:8080/notifications/send?user=${encodeURIComponent(username)}`,
        { method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(message),
        }
      );
      if (response.ok) {
        console.log("Notification sent successfully!");
      } else {
        console.error("Failed to send notification:", response.status);
      }
    } catch (error) {
      console.error("Error sending notification:", error);
    }
    setMessage("");
  };

  return (
    <div className="chat-container">
      <h3>Welcome, {username}! 👋</h3>
      <div className="chat-box">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`chat-msg ${
              msg.startsWith(username + ":") ? "self" : ""
            }`}
          >
            {msg}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chat;
