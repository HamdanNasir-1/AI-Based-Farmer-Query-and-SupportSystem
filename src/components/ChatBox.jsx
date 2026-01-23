const createNewChat = () => ({
  id: Date.now(),
  title: "New Farmer Chat",
  messages: [
    {
      sender: "bot",
      text: "🌱 **New chat started**\n\nHow can I help you today?",
    },
  ],
});

import "../styles/chat.css";
import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

function ChatBox() {
  const chatEndRef = useRef(null);

  const [sessions, setSessions] = useState([
    {
      id: Date.now(),
      title: "New Farmer Chat",
      messages: [
        {
          sender: "bot",
          text: "🌾 **Welcome to AI Farmer Assistant**\n\nAsk me about crops, diseases, fertilizers, or farming tips.",
        },
      ],
    },
  ]);

  const [activeId, setActiveId] = useState(sessions[0].id);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [speaking, setSpeaking] = useState(true); // voice ON by default

  const activeChat = sessions.find((s) => s.id === activeId) || sessions[0];
  const filteredSessions = sessions.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase()),
  );
  const speakText = (text) => {
    if (!speaking) return;

    const synth = window.speechSynthesis;
    synth.cancel(); // stop previous speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 0.95;
    utterance.pitch = 1;

    synth.speak(utterance);
  };

  /* ===== AUTO SCROLL ===== */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat]);

  /* ===== NEW CHAT ===== */
  const newChat = () => {
    const newSession = {
      id: Date.now(),
      title: "New Farmer Chat",
      messages: [
        {
          sender: "bot",
          text: "🌱 **New chat started**\n\nHow can I help you today?",
        },
      ],
    };

    setSessions((prev) => [newSession, ...prev]);
    setActiveId(newSession.id);
  };

  /* ===== SEND MESSAGE ===== */
  const generateTitle = (text) => {
    return text
      .split(" ")
      .slice(0, 5)
      .join(" ")
      .replace(/^\w/, (c) => c.toUpperCase());
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { sender: "user", text: message };
    setMessage("");
    setLoading(true);

    speakText(botMsg.text);
    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      const botMsg = {
        sender: "bot",
        text: data.reply || "No response from AI.",
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeId ? { ...s, messages: [...s.messages, botMsg] } : s,
        ),
      );
    } catch {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeId
            ? {
                ...s,
                messages: [
                  ...s.messages,
                  { sender: "bot", text: "❌ Server error." },
                ],
              }
            : s,
        ),
      );
    }

    setLoading(false);
  };
  const deleteChat = (id) => {
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.id !== id);

      // If at least one chat remains
      if (remaining.length > 0) {
        // If deleted chat was active, switch to first remaining
        if (id === activeId) {
          setActiveId(remaining[0].id);
        }
        return remaining;
      }

      // If no chats left → auto-create new one
      const newChat = createNewChat();
      setActiveId(newChat.id);
      return [newChat];
    });
  };

  return (
    <div className="app-layout">
      {/* ===== SIDEBAR ===== */}
      <aside className="sidebar">
        <button className="new-chat" onClick={newChat}>
          ➕ New Chat
        </button>

        <input
          className="search"
          placeholder="Search chats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="chat-history">
          {filteredSessions.map((s) => (
            <div
              key={s.id}
              className={`history-item ${s.id === activeId ? "active" : ""}`}
            >
              <span className="history-title" onClick={() => setActiveId(s.id)}>
                {s.title}
              </span>

              <span
                className="delete-chat"
                onClick={() => deleteChat(s.id)}
                title="Delete chat"
              >
                🗑
              </span>
            </div>
          ))}
        </div>

        <div className="profile">👤 Login</div>
      </aside>

      {/* ===== CHAT AREA ===== */}
      <main className="chat-area">
        <header className="chat-header">
          <div>
            🌱 AI Farmer Assistant
            <span>Your smart agriculture companion</span>
          </div>

          <button
            className="speaker-btn"
            onClick={() => setSpeaking((prev) => !prev)}
            title="Toggle voice"
          >
            {speaking ? "🔊" : "🔇"}
          </button>
        </header>

        <section className="chat-body">
          {activeChat.messages.map((msg, i) => (
            <div
              key={i}
              className={`chat-bubble ${
                msg.sender === "user" ? "user-bubble" : "bot-bubble"
              }`}
            >
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            </div>
          ))}

          {loading && (
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}

          <div ref={chatEndRef} />
        </section>

        <footer className="chat-input">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about your crops..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </footer>
      </main>
    </div>
  );
}

export default ChatBox;
