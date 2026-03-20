import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import "./Chat.css";

function Chat() {
  const [messages, setMessages] = useState([
    { text: "Hi!", sender: "bot" },
    { text: "How are you?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(true);
  const chatEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    try {
      const res = await fetch("http://localhost:8080/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: input })
      });

      const data = await res.text();

      setMessages(prev => [...prev, { text: data, sender: "bot" }]);
    } catch (e) {
      setMessages(prev => [
        ...prev,
        { text: "Error connecting to AI", sender: "bot" }
      ]);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <>
      {/* Floating button */}
      {!open && (
        <div className="chatToggle" onClick={() => setOpen(true)}>
          💬
        </div>
      )}

      {/* Chat widget */}
      {open && (
        <div className="chatWidget">

          {/* Header */}
          <div className="chatHeader">
            <span>Chat bot</span>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>

          {/* Chat body */}
          <div className="chatBody">
            {messages.map((msg, i) => (
              <div key={i} className={`msg ${msg.sender}`}>
                {msg.sender === "bot" ? (
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                ) : (
                  msg.text
                )}
              </div>
            ))}
            <div ref={chatEndRef}></div>
          </div>

          {/* Input */}
          <div className="chatInput">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Reply..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>➤</button>
          </div>

        </div>
      )}
    </>
  );
}

export default Chat;