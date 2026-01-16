// import { useState } from "react"
// import sendIcon from "../assets/send.png"
// import micIcon from "../assets/mic.png"

// function ChatBox() {
//   const [message, setMessage] = useState("")
//   const [messages, setMessages] = useState([
//     { text: "Hello! How can I help you today?", sender: "bot" }
//   ])

//   const sendMessage = () => {
//     if (!message.trim()) return

//     setMessages([...messages, { text: message, sender: "user" }])
//     setMessage("")

//     // temporary bot reply
//     setTimeout(() => {
//       setMessages(prev => [
//         ...prev,
//         { text: "I am analyzing your problem 🌱", sender: "bot" }
//       ])
//     }, 800)
//   }

//   return (
//     <div className="chat-container">
//       <div className="chat-header">
//         <h2>AI Farmer Assistant</h2>
//       </div>

//       <div className="chat-messages">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.sender}`}>
//             {msg.text}
//           </div>
//         ))}
//       </div>

//       <div className="chat-input">
//         <input
//           type="text"
//           placeholder="Type your question..."
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         />
//         <button onClick={sendMessage}>
//           <img src={sendIcon} alt="Send" />
//         </button>
//         <button>
//           <img src={micIcon} alt="Mic" />
//         </button>
//       </div>
//     </div>
//   )
// }

// export default ChatBox
import { useState } from "react"
import sendIcon from "../assets/send.png"
import micIcon from "../assets/mic.png"

function ChatBox() {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([
    { text: "Hello! I am your AI Farmer Assistant 🌱. How can I help you?", sender: "bot" }
  ])
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!message.trim() || loading) return

    const userMessage = { text: message, sender: "user" }
    setMessages(prev => [...prev, userMessage])
    setMessage("")
    setLoading(true)

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      })

      const data = await response.json()

      setMessages(prev => [
        ...prev,
        { text: data.reply || "I could not understand that. Please try again.", sender: "bot" }
      ])
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { text: "⚠️ Server error. Please try again later.", sender: "bot" }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>AI Farmer Assistant</h2>
      </div>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="message bot">
            Thinking... 🌱
          </div>
        )}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your farming question..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>
          <img src={sendIcon} alt="Send" />
        </button>
        <button disabled>
          <img src={micIcon} alt="Mic" />
        </button>
      </div>
    </div>
  )
}

export default ChatBox
